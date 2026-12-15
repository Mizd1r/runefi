# Runefi architecture

![Architecture](.github/assets/architecture.png)

## Design goals

1. Collateral against runes must keep earning Etchy rewards.
2. Every loan must be inspectable on-chain by anyone.
3. A thin market or a single trade must not be able to open a bad loan or trigger an unfair liquidation.
4. The frontend is a thin client: all rules live in one backend behind a documented API.

## Loan wallets

Etchy pays rewards only to regular wallets: program-owned accounts (PDAs), liquidity pools and Etchy's own wallets are excluded. So each loan gets a **fresh on-curve ed25519 wallet**.

- The key is generated on the server and stored **encrypted** (AES-256-GCM). Each wallet's encryption key is derived (HKDF) from a master key and bound to the wallet address as associated data. The master key is a separate file, not in the database.
- Collateral can leave a loan wallet in exactly two ways:
  - `releaseCollateral` to the borrower: after full repayment, cancellation, or the remainder after liquidation;
  - a swap during liquidation.
- Rewards leave a loan wallet only as a swap into the loan currency, settled to the pool against the debt.
- The pool is the fee payer for every loan wallet transaction. Loan wallets never hold SOL.

## Pricing

The value of collateral is `min(spot, TWAP over 1h, real quote for selling the full amount)`. The depth quote comes from Jupiter and reflects pool liquidity, so a large position in a thin pool is valued at what it can really be sold for.

Quotes expire after ~2 minutes. Between the quote and the deposit the price may move at most 3%; otherwise the loan is cancelled and the collateral returned automatically.

## Lifecycle

```
awaiting_deposit ── deposit confirmed ── disbursing ── active
                                                       │
           rewards: swap WBTC, repay interest then principal
           repayments: verify on-chain transfer, repay interest then principal
           health: LTV >= liquidation threshold by depth AND by TWAP
                     └── liquidating: sell in parts (size cap, impact cap, pause)
                                                       │
                     debt = 0 ── closing ── collateral returned ── closed
                     liquidation complete ── remainder returned ── liquidated
```

Interest accrues continuously per second. Repayments pay interest first, then principal. Overpayments are returned.

## Rewards bot

- Watches the reward token (WBTC) balance of every active rune loan wallet.
- Above a minimum value it swaps the balance into the loan currency through Jupiter, then settles to the pool and reduces the debt.
- The swap output is recorded before it is applied (`proceeds`), so a crash between the swap and the settlement can never apply a reward twice.
- A loan without rewards for longer than a configured time is flagged to the team.
- Rewards arriving after a loan closed are forwarded to the borrower.

## Liquidation

- Triggered when the LTV crosses the liquidation threshold both by the real sale quote and by the 1-hour average.
- Sells in parts: a size cap in USD per part, a maximum price impact per part, and a pause between parts.
- Proceeds pay the debt and a 5% penalty; any leftover proceeds and all remaining collateral go back to the borrower.
- The borrower can repay at any time during liquidation.

## On-chain registry

The Runefi program (see [`program/`](program/)) stores a loan account per loan and receives an instruction for each event: opened, reward repayment, manual repayment, liquidation sale, runes returned, closed. The backend writes through a single authority; anyone can read the accounts and reconcile them with the loan wallets' transactions.

## Operations

- Admin panel with password login (scrypt hash, brute-force limits) and an audit log of every change.
- Alerts on failed payouts and swaps, stuck loans, loans without rewards, loans near liquidation, stale prices and low pool balance.
- Pool withdrawals only to one fixed treasury address configured on the server.
- Global and per-asset pause of new loans without touching open ones.
