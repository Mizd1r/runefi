//! Runefi Registry: публичный on-chain реестр займов Runefi.
//!
//! Залог лежит на отдельном обычном кошельке займа (Etchy не платит награды PDA),
//! а этот реестр фиксирует жизненный цикл каждого займа: открытие, погашение
//! наградами Etchy, ручное погашение, ликвидацию и возврат залога. У каждого
//! события есть подпись реальной транзакции перевода (proof), так что любой
//! может проверить "погашено наградами" и общую статистику прямо в блокчейне.
//!
//! Писать может только `authority` реестра (бэкенд Runefi). Сменить authority
//! может текущий authority или upgrade authority программы.
#![no_std]

use pinocchio::{
    address::Address,
    cpi::{Seed, Signer},
    error::ProgramError,
    sysvars::{clock::Clock, rent::Rent, Sysvar},
    AccountView, ProgramResult,
};
use pinocchio_system::instructions::{Allocate, Assign, CreateAccount, Transfer};

pub mod state;
use state::*;

#[cfg(not(feature = "no-entrypoint"))]
mod entry {
    pinocchio::program_entrypoint!(crate::process_instruction);
    pinocchio::no_allocator!();
    pinocchio::nostd_panic_handler!();

    solana_security_txt::security_txt! {
        name: "Runefi Registry",
        project_url: "https://runefiapp.com",
        contacts: "link:https://runefiapp.com",
        policy: "https://github.com/Mizd1r/runefi/blob/main/SECURITY.md",
        source_code: "https://github.com/Mizd1r/runefi"
    }
}

/// BPFLoaderUpgradeab1e11111111111111111111111
const BPF_LOADER_UPGRADEABLE: Address = Address::new_from_array([
    2, 168, 246, 145, 78, 136, 161, 176, 226, 16, 21, 62, 247, 99, 174, 43, 0, 194, 185, 61, 22,
    193, 36, 210, 192, 83, 122, 16, 4, 128, 0, 0,
]);

// Ошибки программы (Custom).
pub const ERR_UNAUTHORIZED: u32 = 1;
pub const ERR_BAD_STATUS: u32 = 2;
pub const ERR_BAD_KIND: u32 = 3;
pub const ERR_BAD_CURRENCY: u32 = 4;
pub const ERR_ALREADY_INIT: u32 = 5;
pub const ERR_BAD_PROGRAM_DATA: u32 = 6;
pub const ERR_BAD_PDA: u32 = 7;
pub const ERR_OVERFLOW: u32 = 8;

#[inline(always)]
fn err(code: u32) -> ProgramError {
    ProgramError::Custom(code)
}

pub fn process_instruction(program_id: &Address, accounts: &mut [AccountView], data: &[u8]) -> ProgramResult {
    let (tag, rest) = data.split_first().ok_or(ProgramError::InvalidInstructionData)?;
    match *tag {
        IX_INITIALIZE => initialize(program_id, accounts, rest),
        IX_SET_AUTHORITY => set_authority(program_id, accounts, rest),
        IX_OPEN_LOAN => open_loan(program_id, accounts, rest),
        IX_RECORD_EVENT => record_event(program_id, accounts, rest),
        IX_CLOSE_LOAN => close_loan(program_id, accounts, rest),
        _ => Err(ProgramError::InvalidInstructionData),
    }
}

// ---------- helpers ----------

fn read_addr(d: &[u8], off: usize) -> Result<Address, ProgramError> {
    let s = d.get(off..off + 32).ok_or(ProgramError::InvalidInstructionData)?;
    let mut a = [0u8; 32];
    a.copy_from_slice(s);
    Ok(Address::new_from_array(a))
}

fn read_u64(d: &[u8], off: usize) -> Result<u64, ProgramError> {
    let s = d.get(off..off + 8).ok_or(ProgramError::InvalidInstructionData)?;
    let mut a = [0u8; 8];
    a.copy_from_slice(s);
    Ok(u64::from_le_bytes(a))
}

/// d[off] += v (u64, с проверкой переполнения)
fn inc(d: &mut [u8], off: usize, v: u64) -> ProgramResult {
    let n = get_u64(d, off).checked_add(v).ok_or(err(ERR_OVERFLOW))?;
    put_u64(d, off, n);
    Ok(())
}

fn dec(d: &mut [u8], off: usize) {
    let n = get_u64(d, off).saturating_sub(1);
    put_u64(d, off, n);
}

fn inc_u32(d: &mut [u8], off: usize) {
    let n = get_u32(d, off).saturating_add(1);
    put_u32(d, off, n);
}

/// Upgrade authority программы из ProgramData (BPF upgradeable loader).
fn upgrade_authority(program_id: &Address, program_data: &AccountView) -> Result<Address, ProgramError> {
    let (expected, _) = Address::find_program_address(&[program_id.as_ref()], &BPF_LOADER_UPGRADEABLE);
    if program_data.address() != &expected || !program_data.owned_by(&BPF_LOADER_UPGRADEABLE) {
        return Err(err(ERR_BAD_PROGRAM_DATA));
    }
    let d = program_data.try_borrow()?;
    // enum UpgradeableLoaderState::ProgramData { slot: u64, upgrade_authority: Option<Pubkey> }
    if d.len() < 45 || d[0..4] != [3, 0, 0, 0] || d[12] != 1 {
        return Err(err(ERR_BAD_PROGRAM_DATA));
    }
    read_addr(&d, 13)
}

/// Создать PDA с нужным размером. Работает и если на адрес заранее закинули лампорты.
fn create_pda(payer: &AccountView, target: &AccountView, space: usize, owner: &Address, seeds: &[Seed]) -> ProgramResult {
    let signer = [Signer::from(seeds)];
    let need = Rent::get()?.try_minimum_balance(space)?;
    let have = target.lamports();
    if have == 0 {
        return CreateAccount { from: payer, to: target, lamports: need, space: space as u64, owner }.invoke_signed(&signer);
    }
    if have < need {
        Transfer { from: payer, to: target, lamports: need - have }.invoke()?;
    }
    Allocate { account: target, space: space as u64 }.invoke_signed(&signer)?;
    Assign { account: target, owner }.invoke_signed(&signer)
}

fn load_registry_mut<'a>(program_id: &Address, acc: &'a mut AccountView) -> Result<pinocchio::account::RefMut<'a, [u8]>, ProgramError> {
    if !acc.owned_by(program_id) || !acc.is_writable() {
        return Err(ProgramError::InvalidAccountOwner);
    }
    let d = acc.try_borrow_mut()?;
    if d.len() != REGISTRY_LEN || d[0] != DISC_REGISTRY {
        return Err(ProgramError::InvalidAccountData);
    }
    Ok(d)
}

fn load_loan_mut<'a>(program_id: &Address, acc: &'a mut AccountView) -> Result<pinocchio::account::RefMut<'a, [u8]>, ProgramError> {
    if !acc.owned_by(program_id) || !acc.is_writable() {
        return Err(ProgramError::InvalidAccountOwner);
    }
    let d = acc.try_borrow_mut()?;
    if d.len() != LOAN_LEN || d[0] != DISC_LOAN {
        return Err(ProgramError::InvalidAccountData);
    }
    Ok(d)
}

fn check_authority(reg: &[u8], signer: &AccountView) -> ProgramResult {
    if !signer.is_signer() || reg[R_AUTHORITY..R_AUTHORITY + 32] != *signer.address().as_array() {
        return Err(err(ERR_UNAUTHORIZED));
    }
    Ok(())
}

fn now() -> Result<i64, ProgramError> {
    Ok(Clock::get()?.unix_timestamp)
}

/// Событие в логах (sol_log_data): "RFEV", kind, loan_wallet, amount, aux, proof, ts.
fn emit(kind: u8, loan_wallet: &[u8], amount: u64, aux: u64, proof: &[u8], ts: i64) {
    let mut buf = [0u8; EVENT_LEN];
    buf[0..4].copy_from_slice(EVENT_TAG);
    buf[4] = kind;
    buf[5..37].copy_from_slice(loan_wallet);
    buf[37..45].copy_from_slice(&amount.to_le_bytes());
    buf[45..53].copy_from_slice(&aux.to_le_bytes());
    buf[53..117].copy_from_slice(proof);
    buf[117..125].copy_from_slice(&ts.to_le_bytes());
    #[cfg(target_os = "solana")]
    unsafe {
        let parts: [&[u8]; 1] = [&buf];
        pinocchio::syscalls::sol_log_data(parts.as_ptr() as *const u8, 1);
    }
    #[cfg(not(target_os = "solana"))]
    let _ = buf;
}

// ---------- instructions ----------

/// 0 Initialize { authority: [32] }
/// Accounts: [payer = upgrade authority (signer, w), registry PDA (w), program_data, system_program]
fn initialize(program_id: &Address, accounts: &mut [AccountView], d: &[u8]) -> ProgramResult {
    let [payer, registry, program_data, _system, ..] = accounts else {
        return Err(ProgramError::NotEnoughAccountKeys);
    };
    let authority = read_addr(d, 0)?;
    if !payer.is_signer() {
        return Err(ProgramError::MissingRequiredSignature);
    }
    if upgrade_authority(program_id, program_data)? != *payer.address() {
        return Err(err(ERR_UNAUTHORIZED));
    }
    if !registry.is_data_empty() || registry.owned_by(program_id) {
        return Err(err(ERR_ALREADY_INIT));
    }
    let (expected, bump) = Address::find_program_address(&[REGISTRY_SEED], program_id);
    if registry.address() != &expected {
        return Err(err(ERR_BAD_PDA));
    }
    let b = [bump];
    create_pda(payer, registry, REGISTRY_LEN, program_id, &[Seed::from(REGISTRY_SEED), Seed::from(&b)])?;
    let mut r = registry.try_borrow_mut()?;
    r[0] = DISC_REGISTRY;
    r[1] = VERSION;
    r[2] = bump;
    r[R_AUTHORITY..R_AUTHORITY + 32].copy_from_slice(authority.as_array());
    Ok(())
}

/// 1 SetAuthority { new_authority: [32] }
/// Accounts: [signer (current authority or upgrade authority), registry (w), program_data (только для upgrade authority)]
fn set_authority(program_id: &Address, accounts: &mut [AccountView], d: &[u8]) -> ProgramResult {
    let (first, rest) = accounts.split_first_mut().ok_or(ProgramError::NotEnoughAccountKeys)?;
    let (registry, rest) = rest.split_first_mut().ok_or(ProgramError::NotEnoughAccountKeys)?;
    let new_auth = read_addr(d, 0)?;
    if !first.is_signer() {
        return Err(ProgramError::MissingRequiredSignature);
    }
    let mut r = load_registry_mut(program_id, registry)?;
    if check_authority(&r, first).is_err() {
        let pd = rest.first().ok_or(err(ERR_UNAUTHORIZED))?;
        if upgrade_authority(program_id, pd)? != *first.address() {
            return Err(err(ERR_UNAUTHORIZED));
        }
    }
    r[R_AUTHORITY..R_AUTHORITY + 32].copy_from_slice(new_auth.as_array());
    Ok(())
}

/// 2 OpenLoan { currency: u8, flags: u8, loan_id: [16], collateral_amount: u64, principal: u64, proof: [64] }
/// Accounts: [authority (signer, w, payer), registry (w), loan PDA ["loan", loan_wallet] (w), loan_wallet, borrower, collateral_mint, system_program]
fn open_loan(program_id: &Address, accounts: &mut [AccountView], d: &[u8]) -> ProgramResult {
    let [authority, registry, loan, loan_wallet, borrower, collateral_mint, _system, ..] = accounts else {
        return Err(ProgramError::NotEnoughAccountKeys);
    };
    if d.len() < OPEN_DATA_LEN {
        return Err(ProgramError::InvalidInstructionData);
    }
    let currency = d[0];
    let flags = d[1];
    if currency as usize >= CURRENCIES {
        return Err(err(ERR_BAD_CURRENCY));
    }
    let collateral = read_u64(d, 18)?;
    let principal = read_u64(d, 26)?;
    let proof = &d[34..98];

    let mut r = load_registry_mut(program_id, registry)?;
    check_authority(&r, authority)?;

    let (expected, bump) = Address::find_program_address(&[LOAN_SEED, loan_wallet.address().as_ref()], program_id);
    if loan.address() != &expected {
        return Err(err(ERR_BAD_PDA));
    }
    if !loan.is_data_empty() || loan.owned_by(program_id) {
        return Err(err(ERR_ALREADY_INIT));
    }
    let b = [bump];
    create_pda(authority, loan, LOAN_LEN, program_id, &[Seed::from(LOAN_SEED), Seed::from(loan_wallet.address().as_ref()), Seed::from(&b)])?;

    let ts = now()?;
    {
        let mut l = loan.try_borrow_mut()?;
        l[0] = DISC_LOAN;
        l[1] = VERSION;
        l[2] = bump;
        l[3] = STATUS_ACTIVE;
        l[4] = currency;
        l[5] = flags;
        l[L_WALLET..L_WALLET + 32].copy_from_slice(loan_wallet.address().as_array());
        l[L_BORROWER..L_BORROWER + 32].copy_from_slice(borrower.address().as_array());
        l[L_COLL_MINT..L_COLL_MINT + 32].copy_from_slice(collateral_mint.address().as_array());
        l[L_LOAN_ID..L_LOAN_ID + 16].copy_from_slice(&d[2..18]);
        put_u64(&mut l, L_COLLATERAL, collateral);
        put_u64(&mut l, L_PRINCIPAL, principal);
        put_i64(&mut l, L_OPENED_AT, ts);
        put_u32(&mut l, L_EVENTS, 1);
    }
    inc(&mut r, R_OPENED, 1)?;
    inc(&mut r, R_ACTIVE, 1)?;
    inc(&mut r, R_EVENTS, 1)?;
    let c = r_cur(currency, C_PRINCIPAL);
    inc(&mut r, c, principal)?;
    emit(EV_OPEN, loan_wallet.address().as_ref(), principal, collateral, proof, ts);
    Ok(())
}

/// 3 RecordEvent { kind: u8, amount: u64, aux: u64, proof: [64] }
/// kind 1 = погашение наградами Etchy (amount в валюте займа, aux = полученные награды, напр. WBTC sats)
/// kind 2 = ручное погашение (amount)
/// kind 3 = ликвидация части залога (amount = выручка в валюту займа, aux = продано залога)
/// kind 4 = довнесение залога (aux = добавлено залога)
/// Accounts: [authority (signer), registry (w), loan (w)]
fn record_event(program_id: &Address, accounts: &mut [AccountView], d: &[u8]) -> ProgramResult {
    let [authority, registry, loan, ..] = accounts else {
        return Err(ProgramError::NotEnoughAccountKeys);
    };
    if d.len() < EVENT_DATA_LEN {
        return Err(ProgramError::InvalidInstructionData);
    }
    let kind = d[0];
    let amount = read_u64(d, 1)?;
    let aux = read_u64(d, 9)?;
    let proof = &d[17..81];

    let mut r = load_registry_mut(program_id, registry)?;
    check_authority(&r, authority)?;
    let mut l = load_loan_mut(program_id, loan)?;
    if l[3] != STATUS_ACTIVE {
        return Err(err(ERR_BAD_STATUS));
    }
    let cur = l[4];
    match kind {
        EV_REWARD_REPAY => {
            inc(&mut l, L_REPAID_REWARDS, amount)?;
            inc(&mut l, L_REWARDS_IN, aux)?;
            let c = r_cur(cur, C_REPAID_REWARDS);
            inc(&mut r, c, amount)?;
            inc(&mut r, R_REWARD_EVENTS, 1)?;
        }
        EV_MANUAL_REPAY => {
            inc(&mut l, L_REPAID_MANUAL, amount)?;
            let c = r_cur(cur, C_REPAID_MANUAL);
            inc(&mut r, c, amount)?;
        }
        EV_LIQUIDATION => {
            inc(&mut l, L_REPAID_LIQ, amount)?;
            inc(&mut l, L_COLL_LIQUIDATED, aux)?;
            let c = r_cur(cur, C_REPAID_LIQ);
            inc(&mut r, c, amount)?;
        }
        EV_COLLATERAL_ADD => {
            inc(&mut l, L_COLLATERAL, aux)?;
        }
        _ => return Err(err(ERR_BAD_KIND)),
    }
    inc_u32(&mut l, L_EVENTS);
    inc(&mut r, R_EVENTS, 1)?;
    let ts = now()?;
    emit(kind, &l[L_WALLET..L_WALLET + 32], amount, aux, proof, ts);
    Ok(())
}

/// 4 CloseLoan { status: u8 (2 repaid | 3 liquidated | 4 cancelled), collateral_returned: u64, proof: [64] }
/// Accounts: [authority (signer), registry (w), loan (w)]
fn close_loan(program_id: &Address, accounts: &mut [AccountView], d: &[u8]) -> ProgramResult {
    let [authority, registry, loan, ..] = accounts else {
        return Err(ProgramError::NotEnoughAccountKeys);
    };
    if d.len() < CLOSE_DATA_LEN {
        return Err(ProgramError::InvalidInstructionData);
    }
    let status = d[0];
    let returned = read_u64(d, 1)?;
    let proof = &d[9..73];
    let slot = match status {
        STATUS_REPAID => R_REPAID,
        STATUS_LIQUIDATED => R_LIQUIDATED,
        STATUS_CANCELLED => R_CANCELLED,
        _ => return Err(err(ERR_BAD_STATUS)),
    };
    let mut r = load_registry_mut(program_id, registry)?;
    check_authority(&r, authority)?;
    let mut l = load_loan_mut(program_id, loan)?;
    if l[3] != STATUS_ACTIVE {
        return Err(err(ERR_BAD_STATUS));
    }
    let ts = now()?;
    l[3] = status;
    put_u64(&mut l, L_COLL_RETURNED, returned);
    put_i64(&mut l, L_CLOSED_AT, ts);
    inc_u32(&mut l, L_EVENTS);
    inc(&mut r, slot, 1)?;
    dec(&mut r, R_ACTIVE);
    inc(&mut r, R_EVENTS, 1)?;
    emit(EV_CLOSE_BASE + status, &l[L_WALLET..L_WALLET + 32], 0, returned, proof, ts);
    Ok(())
}
