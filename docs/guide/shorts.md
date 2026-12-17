---
description: Rune Shorts on Runefi. Holders lend their runes to a pool and earn interest; traders borrow runes against USDC, sell them and profit when the price goes down. Limits, liquidation, rates and risks.
---

# Rune Shorts

You can short runes now.

Until now you could only bet on a rune going up. With Rune Shorts you can bet on it going down. Rune holders lend their runes to a pool and earn interest. A trader borrows runes against USDC and sells them right away. If the price falls, buying the runes back costs less, and the difference is the trader's profit.

Open shorts, pools and rates: [app.runefi.xyz/shorts](https://app.runefi.xyz/shorts).

## How a short works

<ol class="rf-steps">
<li><b>Pick a rune and a size.</b> For example $20 of ETCHY. The form shows how many runes you borrow, the USDC you deposit, the liquidation price and the price impact.</li>
<li><b>Deposit USDC.</b> You deposit collateral equal to the size of the short (100%). It goes to a wallet created for this short only.</li>
<li><b>Runes are borrowed and sold.</b> Runefi moves the runes from the rune's lending pool to your short wallet and sells them on Jupiter in the same step. The sale proceeds and your collateral stay in USDC on the short wallet.</li>
<li><b>Close any time.</b> Runefi buys the borrowed runes back on Jupiter with the USDC of the short, returns them to the pool, and sends the rest of the USDC to your wallet.</li>
</ol>

| | |
|---|---|
| Profit | the rune falls: buying back costs less than the sale brought in |
| Loss | the rune rises: buying back costs more |
| Collateral | USDC, 100% of the short size |
| Borrow rate | paid in the rune, added to the debt over time |
| Size | up to **$30** of open shorts per wallet |

**Example.** You short $20 of ETCHY at $0.0045: 4,444 ETCHY are borrowed and sold for about $20, you deposit $20, so the short holds $40. ETCHY falls 20% to $0.0036: buying 4,444 ETCHY back costs $16, you get about $24 back, **+$4** minus interest. If ETCHY rises 20% instead, buying back costs $24 and you get about $16, **-$4**.

## Lend your runes

<ol class="rf-steps">
<li><b>Lend.</b> Send runes to the rune's lending pool from the Lend runes tab. You get a share of the pool.</li>
<li><b>Earn.</b> Shorts pay interest in the same rune. Your share grows with it.</li>
<li><b>Withdraw.</b> Free runes come back right away. Runes that are lent out come back when shorts close: if not enough are free, your withdrawal waits in a queue and is paid first in line.</li>
</ol>

**Lent runes don't earn Etchy rewards while lent.** They sit in the pool or are sold by shorts, so Etchy does not pay rewards for them. You earn interest from shorts instead.

## Rates

| | |
|---|---|
| Utilization | runes lent out to shorts / all runes in the pool |
| Borrow rate | **10% APR** at zero utilization, rising to **50% APR** at 50% |
| Lender APR | borrow rate x utilization, 80% of the interest goes to lenders |
| Protocol | 20% of the interest, kept as a reserve in the same rune |
| Max utilization | **50%** of a pool can be lent out, the other half stays free for withdrawals |

Lenders earn when traders open shorts: lender APR = borrow rate x utilization x 80%, so an empty pool earns 0% and a pool at 50% use earns up to **50% x 50% x 80% = 20% APR**.

## Liquidation

A short is safe while the USDC it holds is at least **1.3x** the value of the runes it owes. At open it is 2x.

| | |
|---|---|
| Trigger | USDC held below 1.3x the debt value |
| Price used | the **10-minute median** price, not the spot price: one pumped candle does not liquidate anyone |
| How | the runes are bought back in parts on Jupiter and returned to the pool, until the short is back at 1.6x |
| Penalty | 3% of each part, paid from the short's USDC |
| Rest | when the short is fully bought back, the remaining USDC goes to your wallet |

The page shows the liquidation price before you open the short and on every open short.

## Limits

To keep thin markets from being squeezed or manipulated, shorts open only within these limits:

| | |
|---|---|
| Which runes | runes listed for shorts with at least **$100K** of DEX liquidity |
| Per wallet | **$30** of open shorts |
| Price impact | at most **2%** for the sale at open and for the buyback, by the Jupiter quote |
| Per rune | **$500** of open interest |
| Pool | at most **50%** of the rune's pool lent out |

If the runes cannot be bought back on the market (no liquidity), new shorts on that rune are paused and the team is alerted right away. Your short stays open and the buyback is retried automatically.

## Risks

- **Thin liquidity.** Rune pools are small. A squeeze can push the price up quickly and liquidate shorts. Start small.
- **No Etchy rewards for lent runes.** While your runes are lent, Etchy does not pay rewards for them.
- **Withdraw queue.** If most free runes are lent out, a lender's withdrawal waits until shorts close.
- **Losses for lenders.** If a short cannot be bought back in full, the protocol reserve covers the gap first, then the pool.
- **The most advanced product on Runefi.** A short loses money when the rune goes up, and there is no limit to how far a rune can go up. Liquidation closes the short before the collateral runs out.

## Transparency

Every short has its own wallet, every lending pool has its own wallet, and every sale and buyback is a public transaction on Solana. The page links each one.
