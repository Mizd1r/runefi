---
title: What is Runefi
description: Runefi is a credit layer for Etchy runes and Solana assets. Borrow USDC or SOL against runes, JitoSOL, mSOL and pump.fun memecoins; rune loans repay themselves with Etchy rewards in Bitcoin.
---

# What is Runefi

<div class="rf-hero">
  <div class="rf-eyebrow">Runefi docs</div>
  <h2>The loan that pays itself back in Bitcoin.</h2>
  <p>Borrow USDC or SOL against your Etchy runes without selling them. The Etchy rewards your runes keep earning go straight into repaying the loan.</p>
  <div class="rf-actions">
    <a class="rf-btn primary" href="/guide/how-to-borrow">Take a loan</a>
    <a class="rf-btn ghost" href="/guide/self-repayment">How self-repayment works</a>
  </div>
</div>

Runefi is a lending app on Solana. You lock **Etchy runes** or a **top Solana token** as collateral and receive **USDC or SOL** from the Runefi pool. You keep your position, and you get it back in full when the loan is repaid.

## Why it exists

If you hold runes on [Etchy](https://etchy.fun), selling is the only way to get cash out of them. Selling means giving up the position and the regular rewards Etchy pays to holders.

Runefi gives you a second option: borrow against the runes instead.

## What makes it different

- **One loan, one wallet.** Every loan gets its own fresh Solana wallet. Your collateral sits there and nowhere else, and you can see it on any explorer.
- **Self-repaying loans.** Etchy pays rune holders in WBTC every one to three hours. A loan wallet is a regular holder, so it gets paid too. Runefi swaps those rewards into the loan currency and pays down your debt automatically.
- **Public record.** Loans and every repayment are written to the [Runefi program](/guide/program) on Solana, so anyone can check how much has been repaid by rewards.
- **Fair prices.** Collateral is valued at the lowest of the spot price, the 1-hour average and the real price you would get selling the whole position. A thin pool or one big trade cannot inflate a loan.
- **Gentle liquidation.** If it ever comes to that, collateral is sold in small parts with pauses in between, and whatever is left goes back to you.

<img src="/img/how-it-works.webp?v=2" srcset="/img/how-it-works-800.webp 800w, /img/how-it-works.webp?v=2 1600w" sizes="(max-width: 767px) calc(100vw - 48px), 688px" alt="How self-repayment works" width="1600" height="760" decoding="async">

## Where to start

<div class="rf-cards">
  <a class="rf-card" href="/guide/how-to-borrow"><b>How to take a loan</b><span>Connect a wallet, pick a rune, confirm. About a minute.</span></a>
  <a class="rf-card" href="/guide/self-repayment"><b>Self-repayment</b><span>How Etchy rewards turn into lower debt.</span></a>
  <a class="rf-card" href="/guide/collateral-and-ltv"><b>Collateral and LTV</b><span>What you can borrow against and how much.</span></a>
  <a class="rf-card" href="/guide/liquidation"><b>Liquidation</b><span>What happens if the price falls.</span></a>
  <a class="rf-card" href="/guide/tiers"><b>$RUNEFI tiers</b><span>Lower rates and bigger loans for holders.</span></a>
  <a class="rf-card" href="/guide/rune-listings"><b>Rune Listings</b><span>Created a rune on Etchy? Apply to make it collateral.</span></a>
  <a class="rf-card" href="/risks"><b>Risks in plain words</b><span>Read this before your first loan.</span></a>
</div>

## Products

<div class="rf-cards">
  <a class="rf-card" href="/guide/auto-stack"><b>Auto-Stack</b><span>After repayment, rewards keep buying more of the same rune.</span></a>
  <a class="rf-card" href="/guide/reward-advance"><b>Reward Advance</b><span>Get 30 to 60 days of Etchy rewards upfront in USDC.</span></a>
  <a class="rf-card" href="/guide/memecoins"><b>Memecoin Loans</b><span>Borrow against graduated pump.fun coins at 15% LTV.</span></a>
  <a class="rf-card" href="/guide/runeusd"><b>runeUSD</b><span>A dollar minted against runes in your own vault.</span></a>
  <a class="rf-card" href="/guide/shorts"><b>Rune Shorts</b><span>Short a rune with USDC, or lend runes and earn interest.</span></a>
  <a class="rf-card" href="/guide/liquidation-market"><b>Liquidation Market</b><span>$RUNEFI holders buy liquidated runes first, 5% below market.</span></a>
</div>

## Links

| | |
|---|---|
| App | [app.runefi.xyz](https://app.runefi.xyz) |
| Website | [runefi.xyz](https://runefi.xyz) |
| Source code | [github.com/Mizd1r/runefi](https://github.com/Mizd1r/runefi) |
| API | [api.runefi.xyz](/api/) |
| $RUNEFI contract address | `DsS9kavAZrHmsNNEJWSZ65kBBJSbrRXWZMjBVBAzpump` |
| Buy $RUNEFI | [on Jupiter](https://jup.ag/swap/SOL-DsS9kavAZrHmsNNEJWSZ65kBBJSbrRXWZMjBVBAzpump) or in the app, see [$RUNEFI tiers](/guide/tiers#buying-runefi) |
| List your rune | [Rune Listings](/guide/rune-listings) |
