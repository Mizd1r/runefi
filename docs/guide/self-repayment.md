# Self-repayment with Etchy rewards

This is the core idea of Runefi: **your runes keep earning while they are locked, and the earnings pay the loan.**

<img src="/img/how-it-works.webp?v=2" srcset="/img/how-it-works-800.webp 800w, /img/how-it-works.webp?v=2 1600w" sizes="(max-width: 767px) calc(100vw - 48px), 688px" alt="How self-repayment works" width="1600" height="760" decoding="async">

## How Etchy rewards work

[Etchy](https://etchy.fun) shares trading fees of a rune with its holders. For runes in the **To holders** mode:

- every holder with at least **$20** of the rune takes part (up to the 1,000 largest holders per chain),
- a reward round runs once **$200** of new fees has come in for the rune: every one to three hours for an active rune, less often for a quiet one,
- your share depends on how much you held since the previous round, with a bonus for holding longer,
- a wallet is paid once it is owed at least **100 sats** (a few cents); smaller amounts add up over the next rounds and are never lost,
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

It depends on the rune: its trading volume, how many holders share the rewards, and the size of your position. The loan form shows **expected rewards per year**, when to expect the **first reward repayment** and an **estimated time to repay by rewards** for your amount. These are estimates based on recent rewards, not promises.

Rewards come in batches: Etchy pays a wallet once it is owed 100 sats, and Runefi swaps them into the loan currency once they reach about $0.25. A bigger position reaches both sooner, so it is paid more often. Until then the loan page shows the rewards collected so far.

A simple example:

| | |
|---|---|
| Collateral | $1,000 of a rune |
| Loan (20%) | $200 USDC |
| Interest at 15% APR | $30 per year |
| Rewards at 25% of collateral per year | $250 per year |
| Net | the loan pays itself off in roughly 11 months |

When rewards are higher than the interest, the debt goes down with every reward repayment, and so does the risk of liquidation.

## Things to know

- Etchy decides the reward rules and changes them from time to time. Runefi follows the current rules but cannot control them.
- If a rune stops paying rewards, the loan keeps working as a regular loan. You can repay it at any time.
- Rewards are swapped only above a small minimum value (about $0.25), so very small rewards are batched together.
- A loan wallet is new to Etchy, so its holding bonus starts from zero and grows by 10% a day, up to +50%.
