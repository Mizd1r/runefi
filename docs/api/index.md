# API overview

Everything the Runefi app does goes through a public HTTP API. You can use it to build your own interface, bots or dashboards. A typed client is available: [TypeScript SDK](/api/sdk).

| | |
|---|---|
| Base URL | `https://api.runefiapp.com` |
| Format | JSON in, JSON out. Send `content-type: application/json` on POST. |
| Auth | `Authorization: Bearer <token>` from [wallet sign-in](/api/endpoints#auth). Public endpoints need no auth. |
| Language | Error messages are user-facing English and can be shown as-is. |

## Conventions

### Amounts

Every on-chain amount is returned as an object:

```json
{ "raw": "100038697", "ui": 100.038697 }
```

`raw` is a string in base units (lamports, micro-USDC, token base units). `ui` is a float for display. When **sending** amounts, use UI numbers: `"collateralAmount": 60000`, `"principal": 25.5`.

### Basis points

Fields ending in `Bps` are basis points: `2500` = 25.00%. Used for APR, LTV, fees and thresholds.

### Time

Unix milliseconds.

### Errors

Non-2xx responses look like this:

```json
{ "error": { "code": "quote_rejected", "message": "Cannot open loan: paused", "details": { "errors": ["paused"] } } }
```

| HTTP | Codes | Meaning |
|---|---|---|
| 400 | `bad_request`, `bad_amount`, `quote_rejected`, `insufficient_balance`, `insufficient_collateral`, `too_many_loans`, `bad_status` | Invalid input or business rule |
| 401 | `unauthorized`, `bad_signature`, `bad_nonce` | Sign in again |
| 403 | `user_blocked` | Wallet blocked |
| 404 | `loan_not_found`, `asset_not_found`, `token_not_live` | Not found |
| 409 | `deposit_not_found` (collateral not arrived yet, retry), `already_processed` | Conflict |
| 500 | `internal` | Retry later |

## Transactions

Endpoints that need a wallet action return a base64 **unsigned** transaction (`depositTx`, `tx`) whose fee payer is the user. Deserialize, sign and send it with the wallet:

```ts
import { Transaction, VersionedTransaction } from '@solana/web3.js';

const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
let tx;
try { tx = VersionedTransaction.deserialize(bytes); } catch { tx = Transaction.from(bytes); }
const { signature } = await wallet.signAndSendTransaction(tx);
```

The blockhash inside expires in about 60 to 90 seconds. If the user waits longer, request a new transaction.

## A loan in API calls

```text
POST /api/auth/nonce            get a login message
POST /api/auth/verify           wallet signature  ->  token
GET  /api/me/tokens             runes and tokens in the wallet, accepted or not
POST /api/loans/quote           max loan, fee, APR, liquidation price, rewards
POST /api/loans                 create loan + loan wallet, returns depositTx
     (wallet signs and sends depositTx)
POST /api/loans/:id/deposit     collateral confirmed, loan sent  ->  active
GET  /api/loans/:id             debt, health, events, reward repayments
POST /api/loans/:id/repay-tx    unsigned repayment tx
     (wallet signs and sends tx)
POST /api/loans/:id/repay       apply it; debt 0 = collateral returned
```

Full reference: [Endpoints](/api/endpoints).
