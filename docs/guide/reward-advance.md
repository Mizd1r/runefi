---
description: Reward Advance pays the next 30 to 60 days of your rune's Etchy rewards upfront in USDC. Rewards repay it as they arrive, with 0% interest and a 5% fee.
---

# Reward Advance

**Get next month's Bitcoin today.**

A rune pays you Bitcoin a little every day through Etchy rewards. **Reward Advance** pays the next **30 days** of those rewards to you **now**, in USDC. Then Runefi takes the rewards as they arrive until the advance is repaid. $RUNEFI holders get a longer advance.

## How to get one

<ol class="rf-steps">
<li><b>Open Borrow.</b> Go to <a href="https://app.runefi.xyz/borrow?mode=advance">app.runefi.xyz/advance</a>, it opens Borrow on <b>Reward Advance</b>.</li>
<li><b>Pick a rune and amount.</b> Only runes with <b>Auto-repay</b> that pay Etchy rewards to every holder. The form shows how much you get now, for how many days of rewards and your tier.</li>
<li><b>Read the risk and confirm.</b> Tick the box under <b>If rewards come in lower…</b> and press <b>Get my advance</b>. Your runes go to a fresh loan wallet, USDC goes to your wallet.</li>
</ol>

## How much you get

| | |
|---|---|
| Amount | Expected Etchy rewards for the term x **80%** |
| Term | **30 days** Free, **45 days** Holder, **60 days** Pro ([tiers](/guide/tiers)) |
| Fee | **5%**, kept from the payout |
| Interest | **0%** for the term |
| Limits | Never more than a regular loan on the same runes (rune LTV, $30 per wallet, per-loan limit) |

Expected rewards come from the rune's **actual** Etchy rounds over the last 48 hours, counted conservatively. The collateral must meet the rune's minimum for rewards, the same as for a regular loan.

## How it is repaid

Etchy rewards (WBTC) that arrive on the loan wallet are swapped and applied to the advance, the same as a [self-repaying loan](/guide/self-repayment). The loan page shows **% repaid by rewards**, days passed and what is left.

You can repay part or all of it yourself at any time. When it is repaid, your runes come back to you.

## If rewards come in lower

Rewards can change. If they do not cover the advance by the end of the term, you get **3 extra days**. After that **the rest becomes a regular loan** at the rune's rate for your tier (for example 15% APR on Free). Nothing else changes: rewards keep repaying it, and you can repay or close it any time.

## Risks

- **Rewards can drop.** Etchy decides how much a rune pays. Less rewards mean the rest becomes a regular loan with interest.
- **Price.** The runes are collateral like in any loan. If the rune price falls to the liquidation price, collateral is sold in small parts to close the debt. The advance starts well below the rune's max LTV.
- **Swaps.** Rewards are swapped through Jupiter with a price limit; a failed swap is tried again.

More in [Risks in plain words](/risks).
