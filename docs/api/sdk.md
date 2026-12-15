# TypeScript SDK

`@runefi/sdk` is a small typed client for the [Runefi API](/api/). No runtime dependencies, works in browsers and Node 18+. Source: [`sdk/`](https://github.com/Mizd1r/runefi/tree/main/sdk).

## Install

```bash
git clone https://github.com/Mizd1r/runefi
cd runefi/sdk && npm install && npm run build
```

## Read public data

```ts
import { RunefiClient, bpsToPct } from '@runefi/sdk';

const runefi = new RunefiClient(); // https://api.runefiapp.com

const { assets } = await runefi.assets();
for (const a of assets) {
  console.log(a.symbol, a.autoRepay ? 'self-repaying' : 'regular', `max LTV ${bpsToPct(a.ltvBps)}%`);
}

const stats = await runefi.stats();
console.log(`Repaid by Etchy rewards: $${stats.repaidByRewardsUsd}`);
```

## Sign in

```ts
await runefi.signIn(wallet); // wallet.signMessage + wallet.publicKey
const me = await runefi.me();
```

## Open a loan

```ts
import { Transaction, VersionedTransaction } from '@solana/web3.js';
import { txBytes } from '@runefi/sdk';

const quote = await runefi.quote({ mint, collateralAmount: 60000, currency: 'USDC' });
if (!quote.ok) throw new Error(quote.errors.join(', '));

const { loan, depositTx } = await runefi.openLoan({ mint, collateralAmount: 60000, currency: 'USDC' });
const bytes = txBytes(depositTx);
const tx = (() => { try { return VersionedTransaction.deserialize(bytes); } catch { return Transaction.from(bytes); } })();
await wallet.signAndSendTransaction(tx);

const { loan: active } = await runefi.confirmDeposit(loan.id); // retry on deposit_not_found
```

## Repay

```ts
const { tx } = await runefi.repayTx(loan.id, { full: true });
const { signature } = await wallet.signAndSendTransaction(Transaction.from(txBytes(tx)));
const { loan: closed } = await runefi.repay(loan.id, signature); // status: closed, runes returned
```

## Errors

Every non-2xx response throws a `RunefiError`:

```ts
import { RunefiError } from '@runefi/sdk';

try {
  await runefi.repayTx(loan.id, { amount: 1000 });
} catch (e) {
  if (e instanceof RunefiError && e.code === 'insufficient_balance') {
    // show e.message to the user
  }
}
```

## Methods

| Method | Endpoint |
|---|---|
| `health()` | `GET /api/health` |
| `config()` | `GET /api/config` |
| `assets()` | `GET /api/assets` |
| `stats()` | `GET /api/stats` |
| `prices(mints)` | `GET /api/prices` |
| `tokenQuote(sol)` | `GET /api/token/quote` |
| `signIn(wallet)` | `nonce` + `verify` |
| `me()`, `tier(refresh)`, `myTokens()` | user info |
| `quote(body)`, `openLoan(body)` | quote and create |
| `confirmDeposit(id)`, `depositTx(id)`, `cancelLoan(id)` | deposit step |
| `loans(status)`, `loan(id)` | read loans |
| `repayTx(id, body)`, `repay(id, signature)` | repayment |
| `submitTx(tx)`, `buyTokenTx(sol)` | relay, buy $RUNEFI |
