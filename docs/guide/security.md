# Security

## Your wallet

- Signing in is a **message signature**. It cannot move funds and costs nothing.
- You sign only two kinds of transactions: the **deposit** of collateral to your loan wallet and your **repayments**. Your wallet shows exactly what each one sends.
- Runefi never asks for your seed phrase or private key. Nobody from Runefi will ever ask for it.

## Loan wallets

- One fresh wallet per loan, so loans never mix.
- Keys are encrypted with AES-256-GCM, each with its own derived key bound to the wallet address. The master key is stored separately from the database and from backups of the database.
- Collateral can leave a loan wallet only back to you or to a liquidation swap. These are the only two paths in the code.
- Network fees for loan wallets are paid by the pool, so loan wallets never hold SOL that could be drained.

## Operations

- Every admin action is written to an audit log.
- The team is alerted about failed swaps, stuck loans, loans without rewards, loans near liquidation and low pool balance.
- Withdrawals from the pool can go only to one fixed treasury address set on the server.
- New loans can be paused globally or per asset without affecting open loans.

## Reporting a vulnerability

Please report security issues privately through [GitHub security advisories](https://github.com/Mizd1r/runefi/security/advisories/new). Do not open a public issue for a vulnerability.
