# How to take a loan

You need a Solana wallet (Phantom, Solflare or Backpack), some runes or an accepted token, and a little SOL for the network fee of the deposit transaction.

<ol class="rf-steps">
<li>

**Connect your wallet.** Open [app.runefi.xyz](https://app.runefi.xyz) and connect. The app asks you to sign a short login message. Signing a message costs nothing and cannot move funds.

</li>
<li>

**Pick your collateral.** The dashboard lists your Etchy runes and tokens. Accepted ones show how much you can borrow. Runes marked **Pays itself back in Bitcoin** have automatic repayment.

</li>
<li>

**Choose the amount and currency.** Enter how much collateral to lock and choose **USDC** or **SOL**. You see right away:
- the maximum loan and the amount you will receive after the opening fee,
- the interest rate (APR) for your tier,
- the **liquidation price** of your collateral,
- for runes, the expected yearly rewards and an estimate of how fast they repay the loan.

</li>
<li>

**Confirm.** Runefi creates a fresh loan wallet for this loan and prepares a transaction that moves your collateral there. You review and sign it in your wallet.

</li>
<li>

**Receive the loan.** As soon as the collateral arrives, the pool sends USDC or SOL to your wallet. The loan is now **active**.

</li>
</ol>

::: tip Quotes are live
The quote refreshes while you type and stays valid for about two minutes. If the price moves more than 3% between the quote and the deposit, the loan is cancelled and your collateral is returned automatically. You can simply try again.
:::

## What you see on the loan page

| Field | Meaning |
|---|---|
| Debt | What you owe right now: principal plus interest. Interest accrues every second. |
| Repaid by rewards | How much Etchy rewards have repaid so far. |
| Health | **Healthy**, **Warning** (close to liquidation) or **Liquidatable**. |
| Liquidation price | The collateral price at which liquidation starts, for your current debt. |
| Loan wallet | The address that holds your collateral. Open it in an explorer at any time. |
| History | Every event with its transaction: deposit, payout, rewards, repayments, return of collateral. |

## Limits

- **During the beta: up to $30 per loan and $30 of total debt per wallet**, all loans of the wallet together.
- Up to 3 open loans per wallet.
- Each asset has a minimum collateral value (for self-repaying runes $50, so the loan wallet stays well above the $20 Etchy reward threshold even after a price drop, and rewards arrive often) and a maximum loan size.
- The maximum loan also depends on your [$RUNEFI tier](/guide/tiers); tier limits apply after the beta.
- If you start a loan and do not send the collateral within 15 minutes, it expires. Nothing is lost.

Next: [Repaying and getting runes back](/guide/repaying)
