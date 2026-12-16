# Liquidation

Liquidation protects the pool when collateral is no longer worth enough to cover the loan. Runefi does it slowly and in parts, so it does not crash the chart of your rune and you keep as much as possible.

## When it starts

A loan is liquidated when its LTV reaches the **liquidation threshold** of the asset (for example 40% for ETCHY).

To avoid liquidations caused by a single bad trade, the threshold must be crossed **both** by the real sale price of your collateral **and** by the 1-hour average price. A short spike down on a thin pool is not enough.

Before that, the loan passes the **warning** level: the app shows a red banner on every page. That is the time to add a repayment.

## How it works

<ol class="rf-steps">
<li><b>Offer a small part to holders.</b> A slice of the collateral (for runes about $250 at a time) is first listed as a lot at 5% below the market, and for 3 minutes only $RUNEFI holders can buy it. See <a href="/guide/liquidation-market">Liquidation Market</a>.</li>
<li><b>Or sell it on the market.</b> If no holder buys the lot, the slice is sold on the market, and only if the price impact stays small.</li>
<li><b>Pause.</b> It waits about a minute before the next part, so the market can recover.</li>
<li><b>Repay.</b> Proceeds repay the debt. If the loan is healthy again, selling stops.</li>
<li><b>Return the rest.</b> When the debt is covered, all remaining collateral goes back to your wallet.</li>
</ol>

You can repay during liquidation at any time. A repayment stops further sales as soon as the loan is back under the threshold.

## What it costs

A **5% liquidation penalty** is charged on the repaid amount and goes to the protocol. Everything else stays yours: either as returned collateral or as leftover proceeds.

## Example

| | |
|---|---|
| Loan | $200 USDC against 100,000 runes at $0.01 ($1,000, LTV 20%) |
| Liquidation threshold | 40% |
| Liquidation price | $0.005 per rune |
| If the price drops to $0.0048 | LTV ~41.7%, liquidation starts |
| Sold | about 43,750 runes for ~$210 (debt + 5%), in parts |
| Returned to you | about 56,250 runes |

## How to avoid it

- Borrow less than the maximum. A lower starting LTV leaves more room.
- Watch the **Health** and **Liquidation price** on the loan page.
- Repay part of the debt when you see a warning.
- For runes, rewards lower the debt over time, which moves the liquidation price down.
