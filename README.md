<p align="center">
  <img src=".github/assets/banner.png" alt="Runefi: the loan that pays itself back in Bitcoin" width="100%">
</p>

<p align="center">
  <a href="https://app.runefi.xyz"><img alt="App" src="https://img.shields.io/badge/app-app.runefi.xyz-EC3E0E?style=flat-square&labelColor=000000"></a>
  <a href="https://docs.runefi.xyz"><img alt="Docs" src="https://img.shields.io/badge/docs-docs.runefi.xyz-F17530?style=flat-square&labelColor=000000"></a>
  <a href="https://x.com/getrunefi"><img alt="X: @getrunefi" src="https://img.shields.io/badge/X-%40getrunefi-000000?style=flat-square&logo=x&logoColor=white&labelColor=000000"></a>
  <a href="https://runefi.xyz"><img alt="Website" src="https://img.shields.io/badge/web-runefi.xyz-FFECD6?style=flat-square&labelColor=000000"></a>
  <img alt="Solana" src="https://img.shields.io/badge/chain-Solana-CF1E08?style=flat-square&labelColor=000000">
  <img alt="Collateral" src="https://img.shields.io/badge/collateral-Etchy%20runes-EC3E0E?style=flat-square&labelColor=000000">
  <a href="sdk/"><img alt="SDK" src="https://img.shields.io/badge/sdk-TypeScript-F17530?style=flat-square&labelColor=000000"></a>
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-5A0A00?style=flat-square&labelColor=000000"></a>
</p>

<p align="center">
  <b>Borrow USDC or SOL against Etchy runes, without selling them.</b><br>
  Every loan lives on its own wallet, and the Bitcoin rewards your runes earn repay the debt automatically.
</p>

<p align="center">
  <a href="https://app.runefi.xyz">App</a> ·
  <a href="https://docs.runefi.xyz">Docs</a> ·
  <a href="https://x.com/getrunefi">X</a> ·
  <a href="#how-self-repayment-works">How it works</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#program-and-verified-build">Program</a> ·
  <a href="https://docs.runefi.xyz/api/">API</a> ·
  <a href="sdk/">SDK</a> ·
  <a href="SECURITY.md">Security</a>
</p>

---

## What is Runefi

Runefi is a lending app on Solana for holders of [Etchy](https://etchy.fun) runes and top Solana tokens.

- 🔥 **Keep your runes.** Lock them as collateral and receive USDC or SOL from the Runefi pool. Get them back in full when the loan is repaid.
- ₿ **Loans that repay themselves.** Etchy pays rune holders in WBTC every one to three hours. A Runefi loan wallet is a regular holder, so it gets paid too, and every reward goes into your debt.
- 👛 **One loan, one wallet.** Each loan has its own fresh Solana wallet. Your collateral is always visible on-chain and never mixed with anyone else's.
- 🧾 **Public registry.** Loans and repayments are recorded by the Runefi program on Solana, so "repaid by rewards" is a number anyone can verify.
- ⚖️ **Fair prices, gentle liquidations.** Collateral is valued at the lowest of spot, 1-hour average and the real sale price of the whole position. Liquidations sell in small parts with pauses and return the rest.

## How self-repayment works

<p align="center"><img src=".github/assets/how-it-works.png" alt="How self-repayment works" width="100%"></p>

1. **Deposit runes.** The app creates a fresh loan wallet and you sign one transfer of your runes to it.
2. **Get USDC or SOL.** The pool sends the loan to your wallet as soon as the collateral arrives.
3. **Etchy pays WBTC.** For runes in the *To holders* mode, Etchy shares trading fees with every holder above $20, every one to three hours. The loan wallet is one of them.
4. **Swap and repay.** The rewards bot swaps WBTC into the loan currency through Jupiter and pays interest first, then principal.
5. **Runes come back.** When the debt reaches zero (from rewards, your repayments, or both), all collateral returns to your wallet automatically.

> Why not a program vault? Etchy does not pay rewards to program-owned accounts (PDAs) or pools. A regular wallet per loan is what lets the collateral keep earning.

## Collateral and LTV

<p align="center"><img src=".github/assets/ltv.png" alt="LTV zones" width="100%"></p>

| Asset | Type | Max LTV | Warning | Liquidation | Self-repaying |
|---|---|---|---|---|---|
| ETCHY | $ETCHY | 25% | 32% | 40% | |
| OPCAT | Etchy rune | 20% | 28% | 35% | ✅ |
| SOL | Top token | 50% | 65% | 75% | |
| JUP | Top token | 40% | 55% | 65% | |
| BONK, WIF | Top token | 35% | 50% | 60% | |
| JitoSOL, mSOL | Staked SOL | 45% | 60% | 70% | |
| Memecoins | pump.fun coin | 15% | 22% | 30% | |

Live parameters are shown in the app for each asset. Details: [Collateral and LTV](https://docs.runefi.xyz/guide/collateral-and-ltv), [Liquidation](https://docs.runefi.xyz/guide/liquidation).

## $RUNEFI tiers

| | Free | Holder | Pro |
|---|---|---|---|
| $RUNEFI held | any | from $200 | from $2,000 |
| APR | 15% | 12% | 9% |
| Opening fee | 1% | 0.5% | none |
| Max per loan | $100 | $500 | $2,500 |

A share of protocol revenue buys back and burns $RUNEFI. Details: [Tiers](https://docs.runefi.xyz/guide/tiers).

## Architecture

<p align="center"><img src=".github/assets/architecture.png" alt="Runefi architecture" width="100%"></p>

| Component | Role |
|---|---|
| Web app | Thin client over the public API. Wallet sign-in, quotes, loans, repayments. |
| Runefi API + worker | Quotes, loan lifecycle, pricing (spot, TWAP, depth), rewards bot, partial liquidation, tiers. |
| Loan wallets | One regular Solana wallet per loan. Collateral can leave only back to the borrower or to a liquidation swap. |
| Keystore | Loan wallet keys encrypted with AES-256-GCM, per-wallet derived keys, master key kept apart from the database. |
| Lending pool | USDC and SOL liquidity. Pays network fees for loan wallets, so they never hold SOL. |
| Runefi program | Public on-chain registry of loans and their events. |

More: [ARCHITECTURE.md](ARCHITECTURE.md) and [docs.runefi.xyz/guide/architecture](https://docs.runefi.xyz/guide/architecture).

## Program and verified build

The **Runefi registry** program keeps a public record of every loan: loan wallet, borrower, collateral, currency, principal, and the events of its life (opened, reward repayment, manual repayment, liquidation, runes returned).

| | |
|---|---|
| Program ID (mainnet) | [`RuneQKH5ABvdfMzhrhCdHP2APKTmCk7pysEBF5toLtA`](https://solscan.io/account/RuneQKH5ABvdfMzhrhCdHP2APKTmCk7pysEBF5toLtA) |
| Registry account | `Fs7355DdaeVcYW1NaX7eZYBMpA8ke9MLMn4CLViJPVCK` |
| Source | [`program/`](program) |
| Verified build | [OtterSec: verified](https://verify.osec.io/status/RuneQKH5ABvdfMzhrhCdHP2APKTmCk7pysEBF5toLtA), hash `fb38b9a4966db864def7fe9febc09bee7021be2733c648618905c70110c1aba2` |
| Verify yourself | `solana-verify verify-from-repo --program-id RuneQKH5ABvdfMzhrhCdHP2APKTmCk7pysEBF5toLtA https://github.com/Mizd1r/runefi --mount-path program --library-name runefi_registry --arch v3` |

## Repository layout

```
.
├── program/        Solana program: public loan registry (Rust, Pinocchio)
├── sdk/            @runefi/sdk, typed TypeScript client for the public API
├── docs/           docs.runefi.xyz source (VitePress)
├── ARCHITECTURE.md how loans, wallets, rewards and liquidations work
└── SECURITY.md     how to report a vulnerability
```

## Use the API

```ts
import { RunefiClient } from '@runefi/sdk';

const runefi = new RunefiClient();               // https://api.runefi.xyz
const { assets } = await runefi.assets();         // accepted collateral
await runefi.signIn(wallet);                      // message signature, no funds move
const quote = await runefi.quote({ mint, collateralAmount: 60000, currency: 'USDC' });
console.log(quote.receive.ui, 'USDC at', quote.aprBps / 100, '% APR');
```

Reference: [docs.runefi.xyz/api](https://docs.runefi.xyz/api/).

## Build

```bash
# docs
npm install
npm run docs:dev        # http://localhost:5173

# sdk
cd sdk && npm install && npm run build
```

## Links

- App: [app.runefi.xyz](https://app.runefi.xyz)
- Docs: [docs.runefi.xyz](https://docs.runefi.xyz)
- Website: [runefi.xyz](https://runefi.xyz)
- Risks in plain words: [docs.runefi.xyz/risks](https://docs.runefi.xyz/risks)

## License

[MIT](LICENSE)
