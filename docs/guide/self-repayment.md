# Self-repayment with Etchy rewards

This is the core idea of Runefi: **your runes keep earning while they are locked, and the earnings pay the loan.**

<img src="/img/how-it-works.webp" alt="How self-repayment works" width="1600" height="760" decoding="async">

## How Etchy rewards work

[Etchy](https://etchy.fun) shares trading fees of a rune with its holders. For runes in the **To holders** mode:

- every holder with at least **$20** of the rune takes part (up to the 1,000 largest holders per chain),
- a reward round runs about **once an hour**, when enough new fees have accumulated,
- your share depends on how much you held during that hour, with a bonus for holding longer,
- on Solana rewards are paid in **WBTC** (wrapped Bitcoin).

Etchy does not pay program-owned accounts (PDAs) and liquidity pools. That is why Runefi does not keep collateral in a program vault: **each loan has its own regular wallet**, and to Etchy it is just another holder.

::: tip Which runes repay themselves
Only runes in the **To holders** mode pay rewards to holders. They carry the **Pays itself back in Bitcoin** badge in the app. Runes in other modes and top Solana tokens can still be used as collateral, but they are regular loans that you repay yourself.
:::

## What happens to a reward

<ol class="rf-steps">
<li><b>Reward arrives.</b> WBTC lands on your loan wallet. The loan history shows <i>Etchy reward received</i> with its value.</li>
<li><b>Swap.</b> Every few minutes the rewards bot swaps the WBTC into the loan currency (USDC or SOL) through Jupiter.</li>
<li><b>Repay.</b> The result pays the accrued interest first, then the principal. The history shows <i>Reward repaid debt</i> with both transactions.</li>
<li><b>Record.</b> The repayment is written to the Runefi program on Solana, so the total <i>repaid by rewards</i> is public and verifiable.</li>
</ol>

If rewards ever pay more than the remaining debt, the extra is returned to you and the loan closes.

## How fast does it go?

It depends on the rune: its trading volume, how many holders share the rewards, and the size of your position. The loan form shows **expected rewards per year** and an **estimated time to repay by rewards** for your amount. These are estimates based on recent rewards, not promises.

A simple example:

| | |
|---|---|
| Collateral | $1,000 of a rune |
| Loan (20%) | $200 USDC |
| Interest at 15% APR | $30 per year |
| Rewards at 25% of collateral per year | $250 per year |
| Net | the loan pays itself off in roughly 11 months |

When rewards are higher than the interest, the debt goes down every hour, and so does the risk of liquidation.

## Things to know

- Etchy decides the reward rules and changes them from time to time. Runefi follows the current rules but cannot control them.
- If a rune stops paying rewards, the loan keeps working as a regular loan. You can repay it at any time.
- Rewards are swapped only above a small minimum value, so very small rewards are batched together.
