# Endpoints

Base URL: `https://api.runefi.xyz`. Conventions (amounts, errors, transactions) are on the [API overview](/api/).

## Public

### `GET /api/health`
```json
{ "ok": true, "chain": "solana", "time": 1797345000000 }
```

### `GET /api/config`
Global switches: pause state, currencies, tiers, token mode, loan limits, live features, Reward Advance terms.
```json
{
  "paused": false, "pausedMessage": null,
  "chain": "solana",
  "currencies": [ { "symbol": "USDC", "mint": "EPjF...", "decimals": 6 }, { "symbol": "SOL", "mint": "So111...", "decimals": 9 } ],
  "tiers": [ { "id": "free", "name": "Free", "minUsd": 0, "aprBps": 1500, "openFeeBps": 100, "maxLoanUsd": 100 } ],
  "token": { "mode": "token", "mint": "<RUNEFI mint>", "buyEnabled": true, "buybackBps": 2000 },
  "loan": { "quoteTtlSec": 120, "depositTimeoutMin": 15, "maxActiveLoansPerUser": 3, "maxLoanUsd": 30, "maxUserDebtUsd": 30 },
  "features": { "memecoins": true, "runeUsd": true, "listing": true, "holderRewards": true, "autoStack": true,
    "liqMarket": true, "shorts": true, "rewardAdvance": true, "credit": true },
  "rewardAdvance": { "days": { "free": 30, "holder": 45, "pro": 60 }, "feeBps": 500, "graceDays": 3, "haircutBps": 8000 },
  "devMode": false
}
```
When `paused` is true, show `pausedMessage` and do not offer new loans.

### `GET /api/assets`
Accepted collateral.
```json
{ "assets": [ {
  "mint": "BJL6...ETCH", "symbol": "OPCAT", "name": "OPCAT", "logo": "", "kind": "rune",
  "decimals": 6, "tokenProgram": "token2022", "autoRepay": true, "rewardMint": "3NZ9...",
  "paused": false, "ltvBps": 2000, "warnBps": 2800, "liqBps": 3500, "minCollateralUsd": 50, "maxLoanUsd": 250,
  "aprByTier": { "free": 1500, "holder": 1200, "pro": 900 },
  "expectedRewardsAprBps": 10605,
  "rewardsBasis": { "kind": "actual", "windowHours": 48 },
  "advanceEligible": true,
  "priceUsd": 0.00076
} ] }
```
`kind`: `rune` (Etchy rune), `top` (top Solana token) or `meme` (memecoin). `autoRepay: true` means Etchy rewards repay the loan. `rewardsBasis` says how `expectedRewardsAprBps` was measured (`null` when the asset has no reward estimate), `advanceEligible: true` means a Reward Advance can be taken against it.

### `GET /api/stats`
```json
{ "totalLoans": 120, "activeLoans": 64, "totalIssuedUsd": 18250.5, "repaidByRewardsUsd": 1432.1, "buybacks": 0, "updatedAt": 1797345000000 }
```

### `GET /api/prices?mints=a,b`
`{ "prices": { "<mint>": 0.00765 } }`, up to 50 mints.

### `GET /api/token/quote?sol=1`
$RUNEFI buy quote for `sol` SOL: `{ mint, priceUsd, out, priceImpactBps }`.

## Auth

### `POST /api/auth/nonce`
Body `{ "wallet": "<address>" }`. Returns `{ nonce, message, expiresAt }`. Ask the wallet to sign `message` (UTF-8 bytes).

### `POST /api/auth/verify`
Body `{ "wallet", "nonce", "signature" }`, signature in base58 or base64 (64 bytes ed25519). Returns `{ token, expiresAt, wallet }`. The token lives 7 days.

### `POST /api/auth/logout`
Invalidates the token.

## User (Bearer token)

### `GET /api/me`
```json
{ "wallet": "...", "tier": { }, "loans": { "open": 1, "total": 3 },
  "warnings": [ { "loanId": "loan_...", "health": "warning", "ltvBps": 3400 } ] }
```
Show a banner when `warnings` is not empty.

### `GET /api/me/tier?refresh=1`
```json
{ "mode": "token", "tokenMint": "<RUNEFI mint>",
  "tier": { "id": "holder", "name": "Holder", "minUsd": 200, "aprBps": 1200, "openFeeBps": 50, "maxLoanUsd": 500 },
  "source": "holdings", "tokenBalanceUi": 25000, "tokenPriceUsd": 0.011, "holdingsUsd": 275,
  "nextTier": { "id": "pro", "name": "Pro", "minUsd": 2000, "needUsd": 1725 } }
```
`refresh=1` re-reads holdings right away (after a purchase).

### `GET /api/me/tokens`
Runes and tokens in the wallet.
```json
{ "wallet": "...", "tier": "free", "tokens": [
  { "mint": "GM8E...ETCH", "accepted": true, "isEtchyRune": true, "asset": { }, "balance": { "raw": "...", "ui": 200000 },
    "valueUsd": 1530.6, "maxBorrowUsdEstimate": 100, "meetsMinimum": true },
  { "mint": "XYZ...ETCH", "accepted": false, "isEtchyRune": true, "balance": { "raw": "...", "ui": null } }
] }
```
When Solana RPC is busy (many new wallets at once) the endpoint does not fail with 5xx. It answers 200 with one of these flags:

| flag | meaning | what to do |
|---|---|---|
| `"partial": true` | only balances of accepted assets (read by token account address); the full list is still loading | show it, request again in ~5 s |
| `"stale": true` | the last full list of this wallet (up to 10 minutes old) while a fresh one loads | show it, request again in ~5 s |
| `"pending": true` | balances are not loaded yet, `tokens` may be empty; also has `retryAfterSec` and a human `message` | show "loading", request again after `retryAfterSec` |

The app does this automatically and shows "Loading your wallet balances" instead of an error.

### `POST /api/loans/quote`
Body:
```json
{ "mint": "GM8E...ETCH", "collateralAmount": 60000, "currency": "USDC", "principal": null }
```
`principal: null` = maximum. Response:
```json
{
  "ok": true, "errors": [],
  "asset": { }, "currency": "USDC",
  "collateral": { "raw": "60000000000", "ui": 60000 },
  "tier": { "id": "free", "name": "Free", "source": "holdings" },
  "collateralValueUsd": 458.77,
  "effectivePriceUsd": 0.0076463,
  "prices": { "spotUsd": 0.0076533, "twapUsd": 0.0076, "depthValueUsd": 458.77 },
  "maxPrincipal": { "raw": "100038697", "ui": 100.038697 },
  "principal": { "raw": "100038697", "ui": 100.038697 },
  "openFee": { "raw": "1000386", "ui": 1.000386 },
  "receive": { "raw": "99038311", "ui": 99.038311 },
  "aprBps": 1500, "ltvBps": 2180,
  "liquidationPriceUsd": 0.0041667, "warnPriceUsd": 0.0052083,
  "expectedRewardsUsdPerYear": 27.53,
  "estDaysToRepayByRewards": 1450,
  "limits": { "assetLeftUsd": 5000, "poolCapLeftUsd": 5000, "poolCashUsd": 4998.07 }
}
```
`collateralValueUsd` uses the lowest of spot, 1-hour average and the real sale quote for the full amount.

When `ok` is false, `errors` lists the reasons: `paused`, `asset_paused`, `currency_disabled`, `collateral_below_minimum`, `principal_above_max`, `principal_below_minimum`, `principal_zero`, `max_principal_zero`, `no_price`, `no_liquidity`, `pool_limit_reached`, `asset_limit_reached`, `collateral_amount_zero`, `no_currency_price`.

### `POST /api/loans`
Same body as the quote. Creates the loan and its loan wallet.
```json
{ "loan": { "status": "awaiting_deposit" }, "depositTx": "<base64 unsigned tx>", "memo": "runefi:deposit:loan_..." }
```
Sign and send `depositTx`, then call `/deposit`.

### `POST /api/loans/:id/deposit`
Call after the deposit transaction is confirmed. Returns `{ loan }` with `status: "active"`. On `409 deposit_not_found`, retry every 2 to 3 seconds (deposits are also detected automatically). If the price moved more than the tolerance since the quote, the loan is cancelled and the collateral returned.

### `POST /api/loans/:id/deposit-tx`
A fresh deposit transaction if the previous one expired: `{ depositTx, memo }`.

### `POST /api/loans/:id/cancel`
Cancels a loan that is still awaiting deposit. Any collateral already sent is returned.

### `GET /api/loans?status=open|closed`
`{ loans: Loan[] }`, newest first.

### `GET /api/loans/:id`
`{ loan, events, rewards }`.

**Loan**
```json
{
  "id": "loan_0mxoso7k6344bb1769585",
  "status": "active",
  "asset": { "mint": "GM8E...ETCH", "symbol": "ETCHY", "kind": "rune", "decimals": 6, "autoRepay": true },
  "currency": "USDC",
  "loanWallet": "9x...",
  "collateral": { "raw": "60000000000", "ui": 60000 },
  "principalInitial": { "raw": "100000000", "ui": 100 },
  "debt": { "principal": { }, "interest": { }, "total": { "raw": "95612003", "ui": 95.612003 }, "usd": 95.61 },
  "openFee": { "raw": "1000000", "ui": 1 },
  "aprBps": 1500, "tierId": "free",
  "repaidByRewards": { "raw": "4387997", "ui": 4.387997 },
  "repaidManually": { "raw": "0", "ui": 0 },
  "health": "healthy", "ltvBps": 2180,
  "thresholds": { "ltvBps": 2500, "warnBps": 3200, "liqBps": 4000 },
  "collateralValueUsd": 458.7, "priceUsd": 0.00765,
  "liquidationPriceUsd": 0.00398, "warnPriceUsd": 0.00498,
  "expectedRewardsUsdPerYear": 27.5, "lastRewardAt": 1797344757513,
  "closeReason": null,
  "createdAt": 0, "openedAt": 0, "closedAt": null, "updatedAt": 0
}
```
`debt.total` grows every second. Statuses: `awaiting_deposit`, `disbursing`, `disburse_failed`, `active`, `liquidating`, `closing`, `closed`, `liquidated`, `expired`, `cancelled`. Health: `healthy`, `warning`, `liquidatable`.

**Events** `{ id, ts, type, amount, currency, txSig, data }`:

| type | Meaning |
|---|---|
| `created` | Loan created |
| `deposit_confirmed` | Collateral received |
| `disbursed` | Loan sent to the borrower |
| `deposit_rejected` | Price moved or limit reached, collateral returned |
| `reward_received` | Etchy reward arrived (WBTC, `data.usd`) |
| `reward_repayment` | Reward repaid debt (`data.interest`, `data.principal`, `data.excess`) |
| `repayment` | Borrower repaid |
| `excess_returned` | Overpayment returned |
| `liquidation_started`, `liquidation_sale` | Liquidation and each sold part |
| `collateral_returned`, `rewards_forwarded`, `closed`, `liquidated`, `cancelled`, `expired` | Closing events |

**Rewards** (one row per reward swap): `{ ts, rewardMint, rewardAmount, rewardUsd, outAmount, interestPaid, principalPaid, excess, swapSig, settleSig, status, currency }`.

### `POST /api/loans/:id/repay-tx`
Body `{ "amount": 20 }` (loan currency) or `{ "full": true }`. Full = current debt plus about three minutes of interest; any overpayment is returned.
```json
{ "tx": "<base64 unsigned>", "memo": "runefi:repay:loan_...", "amount": { "raw": "...", "ui": 95.62 }, "currency": "USDC" }
```
`400 insufficient_balance` (`details.need`, `details.have`) when the wallet lacks funds.

### `POST /api/loans/:id/repay`
Body `{ "signature": "<tx signature>" }`. Verifies the payment on-chain and applies it: interest first, then principal. Returns `{ loan }`. When the debt is zero the status becomes `closed` and collateral is sent back. `409 already_processed` if the signature was already counted.

### `POST /api/tx/submit`
Body `{ "tx": "<base64 signed>" }`, returns `{ signature }`. Optional relay if you sign without sending.

### `POST /api/token/buy-tx`
Body `{ "solAmount": 0.5 }`, returns `{ tx, expectedOut }`: a Jupiter swap from SOL to $RUNEFI. After sending, call `GET /api/me/tier?refresh=1`.
