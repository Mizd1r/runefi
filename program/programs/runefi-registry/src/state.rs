//! Раскладка аккаунтов и формат инструкций. Всё little-endian, без выравнивания.
//! Эти же смещения использует TS-клиент (app/src/chain/registry.ts) и README.

pub const VERSION: u8 = 1;
pub const REGISTRY_SEED: &[u8] = b"registry";
pub const LOAN_SEED: &[u8] = b"loan";

pub const IX_INITIALIZE: u8 = 0;
pub const IX_SET_AUTHORITY: u8 = 1;
pub const IX_OPEN_LOAN: u8 = 2;
pub const IX_RECORD_EVENT: u8 = 3;
pub const IX_CLOSE_LOAN: u8 = 4;

pub const DISC_REGISTRY: u8 = 1;
pub const DISC_LOAN: u8 = 2;

pub const STATUS_ACTIVE: u8 = 1;
pub const STATUS_REPAID: u8 = 2;
pub const STATUS_LIQUIDATED: u8 = 3;
pub const STATUS_CANCELLED: u8 = 4;

// Типы событий (в логах и в RecordEvent)
pub const EV_OPEN: u8 = 0;
pub const EV_REWARD_REPAY: u8 = 1;
pub const EV_MANUAL_REPAY: u8 = 2;
pub const EV_LIQUIDATION: u8 = 3;
pub const EV_COLLATERAL_ADD: u8 = 4;
/// Закрытие: 10 + статус (12 погашен, 13 ликвидирован, 14 отменён)
pub const EV_CLOSE_BASE: u8 = 10;

pub const EVENT_TAG: &[u8; 4] = b"RFEV";
pub const EVENT_LEN: usize = 125;

pub const OPEN_DATA_LEN: usize = 98; // 1+1+16+8+8+64
pub const EVENT_DATA_LEN: usize = 81; // 1+8+8+64
pub const CLOSE_DATA_LEN: usize = 73; // 1+8+64

/// Валюты займа: 0 = SOL, 1 = USDC, 2..3 резерв.
pub const CURRENCIES: usize = 4;

// ---- Registry (PDA ["registry"]) ----
// 0 disc, 1 version, 2 bump, 3..8 reserved
pub const R_AUTHORITY: usize = 8; // [32]
pub const R_OPENED: usize = 40; // u64 всего открыто
pub const R_ACTIVE: usize = 48; // u64 активных
pub const R_REPAID: usize = 56; // u64 закрыто погашением
pub const R_LIQUIDATED: usize = 64; // u64 закрыто ликвидацией
pub const R_CANCELLED: usize = 72; // u64 отменено
pub const R_EVENTS: usize = 80; // u64 всего событий
pub const R_REWARD_EVENTS: usize = 88; // u64 погашений наградами
pub const R_CURRENCY: usize = 96; // CURRENCIES x 32 байта
pub const C_PRINCIPAL: usize = 0; // выдано (base units)
pub const C_REPAID_REWARDS: usize = 8; // погашено наградами Etchy
pub const C_REPAID_MANUAL: usize = 16; // погашено вручную
pub const C_REPAID_LIQ: usize = 24; // погашено ликвидацией
pub const REGISTRY_LEN: usize = R_CURRENCY + CURRENCIES * 32 + 32; // 256, хвост 32 байта резерв

#[inline(always)]
pub const fn r_cur(currency: u8, field: usize) -> usize {
    R_CURRENCY + (currency as usize) * 32 + field
}

// ---- Loan (PDA ["loan", loan_wallet]) ----
// 0 disc, 1 version, 2 bump, 3 status, 4 currency, 5 flags, 6..8 reserved
pub const L_WALLET: usize = 8; // [32] кошелёк займа (хранит залог, получает награды)
pub const L_BORROWER: usize = 40; // [32]
pub const L_COLL_MINT: usize = 72; // [32] mint залога (руна/токен)
pub const L_LOAN_ID: usize = 104; // [16] id займа в бэкенде
pub const L_COLLATERAL: usize = 120; // u64 залог (base units)
pub const L_PRINCIPAL: usize = 128; // u64 сумма займа (base units валюты)
pub const L_REPAID_REWARDS: usize = 136; // u64
pub const L_REPAID_MANUAL: usize = 144; // u64
pub const L_REPAID_LIQ: usize = 152; // u64
pub const L_REWARDS_IN: usize = 160; // u64 получено наград (raw units токена наград, напр. WBTC)
pub const L_COLL_LIQUIDATED: usize = 168; // u64 продано залога при ликвидации
pub const L_COLL_RETURNED: usize = 176; // u64 возвращено залога заёмщику
pub const L_OPENED_AT: usize = 184; // i64 unix
pub const L_CLOSED_AT: usize = 192; // i64 unix
pub const L_EVENTS: usize = 200; // u32 число событий
pub const LOAN_LEN: usize = 208;

#[inline(always)]
pub fn get_u64(d: &[u8], off: usize) -> u64 {
    let mut a = [0u8; 8];
    a.copy_from_slice(&d[off..off + 8]);
    u64::from_le_bytes(a)
}
#[inline(always)]
pub fn put_u64(d: &mut [u8], off: usize, v: u64) {
    d[off..off + 8].copy_from_slice(&v.to_le_bytes());
}
#[inline(always)]
pub fn put_i64(d: &mut [u8], off: usize, v: i64) {
    d[off..off + 8].copy_from_slice(&v.to_le_bytes());
}
#[inline(always)]
pub fn get_u32(d: &[u8], off: usize) -> u32 {
    let mut a = [0u8; 4];
    a.copy_from_slice(&d[off..off + 4]);
    u32::from_le_bytes(a)
}
#[inline(always)]
pub fn put_u32(d: &mut [u8], off: usize, v: u32) {
    d[off..off + 4].copy_from_slice(&v.to_le_bytes());
}
