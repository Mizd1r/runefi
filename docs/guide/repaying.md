# Repaying and getting runes back

There are two ways a loan gets repaid, and they work together.

## 1. Automatically, with rewards

For runes with automatic repayment, every Etchy reward that lands on the loan wallet is swapped into the loan currency and applied to the debt. You do not need to do anything. See [Self-repayment](/guide/self-repayment).

## 2. Manually, any time

On the loan page press **Repay** and choose:

- **Part of the debt.** Enter any amount in the loan currency (USDC or SOL).
- **Full repayment.** The app adds about three minutes of interest on top so the loan closes in one go. Anything paid above the final debt is sent back to you automatically.

You sign one transfer in your wallet. There is no penalty for repaying early and no minimum loan duration.

Payments go to **interest first, then principal**.

## Getting your collateral back

When the debt reaches zero, the loan closes and the loan wallet sends **all of your collateral** back to the wallet that opened the loan. No extra step is needed.

If Etchy rewards arrive on the loan wallet after it closed, they are forwarded to you too.

::: info Closed by rewards
If rewards alone pay off the whole debt, the loan closes with the reason *repaid by rewards* and your runes come back the same way.
:::

## Loan statuses

| Status | What it means |
|---|---|
| Awaiting deposit | Loan created, waiting for your collateral transfer. |
| Disbursing | Collateral received, the loan is being sent to you. |
| Active | Loan is running. |
| Liquidating | Collateral is being sold in parts. You can still repay to stop it. |
| Closing | Collateral is on its way back to you. |
| Closed | Fully repaid. |
| Liquidated | Closed by liquidation. Leftover collateral was returned. |
| Expired / Cancelled | Collateral never arrived, or the deposit was rejected and returned. |
