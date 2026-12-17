# Collateral and LTV

## What you can borrow against

| Type | Examples | Self-repaying |
|---|---|---|
| Etchy runes (To holders mode) | OPCAT and other listed runes | Yes, with Etchy rewards in WBTC |
| $ETCHY | ETCHY | No, regular loan |
| Top Solana tokens | SOL, JUP, BONK, WIF | No, regular loan |
| Staked SOL | JitoSOL, mSOL | No, regular loan |

Only assets on the whitelist are accepted. A rune is listed when it has enough real liquidity to be sold safely if needed. Runes in your wallet that are not listed show as **Not accepted yet**.

Graduated pump.fun coins are accepted automatically when they pass liquidity and safety checks, with a 15% LTV. See [Memecoin Loans](/guide/memecoins).

## What LTV means

**LTV (loan to value)** is your debt divided by the value of your collateral. A $200 loan against $1,000 of runes has an LTV of 20%.

Every asset has three numbers:

- **Max LTV**: the most you can borrow when opening a loan.
- **Warning**: the app shows a warning banner and the loan turns to *Warning*.
- **Liquidation**: collateral starts being sold to repay the loan.

<img src="/img/ltv.webp" alt="LTV zones" width="1600" height="560" decoding="async">

## Current parameters

| Asset | Max LTV | Warning | Liquidation |
|---|---|---|---|
| ETCHY | 25% | 32% | 40% |
| OPCAT | 20% | 28% | 35% |
| SOL | 50% | 65% | 75% |
| JUP | 40% | 55% | 65% |
| BONK, WIF | 35% | 50% | 60% |
| JitoSOL, mSOL | 45% | 60% | 70% |
| [Memecoins](/guide/memecoins) | 15% | 22% | 30% |

Parameters can change as markets change. The app always shows the live values for each asset before you confirm, and the rules of an open loan are shown on its page.

Runes are volatile and often have thin markets, so they get a lower LTV than SOL. A low starting LTV gives a lot of room: a rune at 25% LTV has to fall by **37.5%** before liquidation starts.

## How collateral is valued

Runefi uses the **lowest** of three prices:

1. the current spot price,
2. the average price over the last hour,
3. the price you would actually get selling the **whole** collateral now (a real quote that accounts for pool depth).

This protects you and the pool from a single spike or a thin pool. A big position in a small pool is valued at what it can really be sold for.

## Why your LTV usually goes down

Interest raises the debt a little every second. For self-repaying runes the rewards lower it with every reward repayment. When rewards are bigger than interest, your LTV falls over time even if the price stays flat.
