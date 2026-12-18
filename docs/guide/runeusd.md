---
description: runeUSD is a dollar minted against Etchy runes in your own vault. Limits, how the 1:1 USDC swap (PSM) works and why USDC out depends on the reserve.
---

# runeUSD

runeUSD is a dollar minted against Etchy runes. You lock runes in your own vault and mint runeUSD against them. No lending pool sits in the way: the runes back the dollar directly.

You get your runes back when you repay the vault in runeUSD. Etchy rewards on the locked runes keep repaying the vault on their own, like a regular Runefi loan.

## How a vault works

<ol class="rf-steps">
<li><b>Pick a rune and an amount.</b> In the app open <b>runeUSD</b>, choose a listed rune and how much runeUSD you want.</li>
<li><b>Send the runes.</b> They go to a separate wallet created only for your vault. Nothing else is held there.</li>
<li><b>Get runeUSD.</b> As soon as the deposit is confirmed, runeUSD is minted to your wallet.</li>
<li><b>Repay any time.</b> Pay back in runeUSD, part or all. The repaid runeUSD is burned. When the debt is zero, all runes go back to your wallet.</li>
</ol>

While the vault is open, Etchy rewards on your runes are swapped and repay the debt automatically.

## Limits

runeUSD starts with small limits. They will grow as the system proves itself.

| | |
|---|---|
| Mint up to | **25%** of the rune value (LTV 25%) |
| Smallest vault | **$10** of runeUSD (so at least ~$40 of runes) |
| Largest vault | **$30** of runeUSD |
| Per wallet | **$30** of runeUSD debt in total, up to **3** open vaults |
| Per rune | **$150** of runeUSD across all vaults |
| All of runeUSD | **$300** of runeUSD debt across all vaults |
| Stability fee | **5%** a year on the vault debt |
| Mint fee | **0.5%** once, when runeUSD is minted |

When a limit is reached, the app shows how much is still available. Repaying a vault frees the limit again.

## Liquidation

A vault is liquidated the same way as a loan: when its LTV reaches the liquidation threshold of the rune, runes are sold in small parts and the USDC covers the debt. Selling stops as soon as the vault is healthy again, and everything left goes back to you. The vault liquidation penalty is **10%** of the repaid amount. See [Liquidation](./liquidation).

Since you can mint only 25% of the rune value, the rune price has to fall a lot before a vault gets near liquidation.

## The 1:1 swap with USDC (PSM)

On the runeUSD page anyone can swap USDC and runeUSD 1:1. This is the PSM (peg stability module). The fee is **0.1%** each way.

- **USDC to runeUSD**: always available. Your USDC goes into the PSM reserve and the same amount of runeUSD is minted to you.
- **runeUSD to USDC**: paid from the PSM reserve. The runeUSD you send is burned.

Swapping keeps the price at $1: if runeUSD trades below a dollar somewhere, it is cheap to buy it there and repay a vault with it; if it trades above, it is cheap to mint it with USDC here.

## Why USDC out depends on the reserve

A vault mints runeUSD against runes. No USDC comes in at that moment, so this runeUSD is backed by runes, not by USDC.

USDC enters the PSM reserve only in three ways:

- someone swaps USDC to runeUSD;
- Etchy rewards repay a vault (they are swapped to USDC);
- a vault is liquidated (runes are sold for USDC).

So the USDC you can take out at any moment is the USDC that came into the reserve this way. The app shows the exact amount available right now. If you ask for more, it suggests a smaller amount; if the reserve is used up, you can still hold runeUSD or use it to repay any vault, where it always counts as $1.

## Checking the numbers

The runeUSD page shows live:

- runeUSD in circulation and the number of active vaults;
- backing: vault debt plus the USDC reserve;
- runes locked in vaults and their value against the debt;
- the stability fee and the mint limit.

Fees from runeUSD (mint fee, stability fee, PSM fee): 30% go to $RUNEFI holders in Bitcoin ([BTC to holders](/guide/btc-to-holders)), the rest buys back and burns $RUNEFI.
