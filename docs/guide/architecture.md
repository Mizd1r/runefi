# Architecture

<img src="/img/architecture.webp?v=2" alt="Runefi architecture" width="1600" height="900" decoding="async">

## Components

| Component | Role |
|---|---|
| **Web app** | Thin client. Shows your tokens, quotes and loans, asks your wallet to sign. All logic is on the backend, behind a [documented API](/api/). |
| **Runefi API + worker** | Quotes, loan lifecycle, prices, rewards bot, liquidation, tiers. One service with background jobs. |
| **Loan wallets** | One fresh regular Solana wallet per loan. Holds the collateral and receives Etchy rewards. |
| **Keystore** | Loan wallet keys, encrypted with AES-256-GCM. Each key has its own derived encryption key; the master key lives separately from the database. |
| **Lending pool** | USDC and SOL that fund loans. Receives repayments and pays network fees for loan wallet transactions, so loan wallets never need SOL. |
| **Jupiter** | Prices, sale quotes with real depth, swaps of rewards and liquidation sales. |
| **Etchy** | Pays WBTC rewards to rune holders after each fee round, including loan wallets. |
| **Runefi program** | Public on-chain registry of loans and their events. See [Program and verify](/guide/program). |

## Why a wallet per loan, not a program vault

Etchy does not pay rewards to program-owned accounts (PDAs). A classic lending vault would lose the rewards that make Runefi loans repay themselves. So every loan gets a regular wallet that Etchy treats as an ordinary holder.

The trade-off is custody: the loan wallet keys are held by Runefi. They are protected with strict rules in code:

- Collateral leaves a loan wallet **only** in two cases: back to the borrower after repayment, or to a swap during liquidation.
- Rewards leave a loan wallet only as a swap into the loan currency that repays the debt.
- There is no code path that sends collateral anywhere else.
- Every movement is a public transaction and is recorded in the Runefi program.

## Loan lifecycle

```
quote  ──  create loan + loan wallet  ──  you sign the deposit
   ──  collateral confirmed  ──  pool sends the loan  ──  ACTIVE
          │                                                  │
          ├── Etchy reward ── swap ── repay interest, then principal
          ├── your repayment ── repay interest, then principal
          └── LTV at threshold ── sell in parts ── repay
   debt = 0  ──  collateral returned  ──  CLOSED
```

## Reliability rules

- A swap result is saved before it is applied to the debt, so a restart can never count a reward twice.
- A failed payout is never retried automatically; it is flagged to the team, and your collateral stays safe on the loan wallet.
- One bad transaction never blocks the processing of other loans.
- Prices that are too old stop new loans and liquidations for that asset until fresh prices arrive.
