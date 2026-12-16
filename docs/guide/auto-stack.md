---
description: Auto-Stack keeps your Etchy rewards working after the loan is repaid. Each new reward buys more of the same rune, so your bag grows. One switch in the borrow form.
---

# Auto-Stack

**First Bitcoin pays your loan. Then it grows your bag.**

A rune loan on Runefi repays itself: Etchy rewards (WBTC) that arrive on the loan wallet are swapped and applied to the debt. With **Auto-Stack** on, the rewards do not stop when the debt reaches zero. Every new reward buys more of the **same rune**, and your bag starts to grow.

## How to turn it on

<ol class="rf-steps">
<li><b>Open Borrow.</b> Go to <a href="https://app.runefi.xyz/borrow">app.runefi.xyz/borrow</a> and pick a rune with <b>Auto-repay</b>.</li>
<li><b>Switch on Auto-Stack.</b> The switch is under the loan amount. Loan terms show <b>After repayment: Rewards buy more</b> of your rune.</li>
<li><b>Take the loan as usual.</b> Everything else works like any Runefi loan, see <a href="/guide/how-to-borrow">How to take a loan</a>.</li>
</ol>

You can also turn Auto-Stack on or off later on the loan page.

Auto-Stack is available for runes that repay with Etchy rewards. Tokens without auto-repay and runeUSD vaults do not have it.

## What happens after repayment

1. The debt reaches zero, from rewards or because you repaid it yourself.
2. The loan switches to **Stacking**. Your runes **stay in the loan wallet**, so the holding time Etchy counts for that wallet keeps going and rewards keep coming.
3. Each new reward is swapped through Jupiter into the same rune and added to the bag in the loan wallet. Small rewards wait until they are worth at least **$0.25**, so network fees do not eat them.
4. The loan page shows the bag, how much was bought with Bitcoin, a growth chart and every buy with its transaction.

There is no debt in Stacking, so there is **no liquidation** and the loan does not use your borrowing limit.

## Withdraw the bag

Press **Withdraw bag** on the loan page at any time. All runes in the loan wallet, including everything Auto-Stack bought, and any rewards still waiting, are sent to your wallet. The loan closes and Auto-Stack stops for it.

## Fee

Runefi keeps **5% of each reward** that Auto-Stack swaps. The other 95% buys your rune. The fee goes to protocol revenue, which funds $RUNEFI buybacks like any other fee.

## Limits

- **4% of supply.** Etchy does not pay rewards to wallets holding more than 4% of a rune's supply. Auto-Stack stops buying when the bag gets close to that (3.5%) and the loan page says why. Withdraw the bag to keep it in your own wallet.
- **Bag limit.** One loan's bag can grow up to **$2,500**. After that buying stops; rewards keep collecting in the loan wallet and come with the bag when you withdraw.

When the reason goes away, for example the price moves back, buying resumes by itself.

## Risks

- **Price.** Auto-Stack buys the rune at the market price at the time of each reward. If the rune falls, the bag is worth less in dollars, even if it holds more runes.
- **Rewards can change.** Etchy decides how much a rune pays and can change its rules. Fewer rewards mean slower growth.
- **Swap.** Each buy goes through Jupiter with a price limit; if a swap fails, it is tried again on the next run.

More in [Risks in plain words](/risks).
