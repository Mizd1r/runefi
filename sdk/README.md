# @runefi/sdk

Typed TypeScript client for the [Runefi](https://runefiapp.com) API. Zero runtime dependencies, works in browsers and Node 18+.

```ts
import { RunefiClient } from '@runefi/sdk';

const runefi = new RunefiClient();               // https://api.runefiapp.com

const { assets } = await runefi.assets();         // accepted collateral, limits, rates
const stats = await runefi.stats();               // total issued, repaid by rewards, active loans

await runefi.signIn(wallet);                      // wallet signs a login message, token lives 7 days
const quote = await runefi.quote({ mint, collateralAmount: 60000, currency: 'USDC' });
const { loan, depositTx } = await runefi.openLoan({ mint, collateralAmount: 60000, currency: 'USDC' });
```

Full flow with a browser wallet: [`examples/borrow.ts`](examples/borrow.ts).
Endpoint reference: [docs.runefiapp.com/api](https://docs.runefiapp.com/api/).

## Build

```bash
cd sdk
npm install
npm run build
```

## Errors

Every non-2xx response throws `RunefiError` with a stable `code` (`quote_rejected`, `insufficient_balance`, `deposit_not_found`, ...) and a user-facing English `message`.
