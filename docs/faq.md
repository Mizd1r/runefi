# FAQ

## General

### Do I have to sell my runes?
No. That is the point of Runefi. Your runes are locked on a loan wallet and come back to you in full when the loan is repaid.

### Which wallets work?
Any Solana wallet: Phantom, Solflare, Backpack.

### Which currencies can I borrow?
USDC or SOL. You choose when opening the loan; the loan is repaid in the same currency.

### Is there a minimum loan duration or an early repayment fee?
No. Repay any part at any time.

## Rewards

### Does my loan wallet really get Etchy rewards?
Yes, for runes in the **To holders** mode. A loan wallet is a regular Solana wallet, and Etchy pays it like any other holder with at least $20 of the rune. Each reward and repayment is visible in the loan history with its transactions.

### Why was there no reward this hour?
Etchy runs a round when enough fees have accumulated for that rune, usually about once an hour. Quiet runes pay less often. Very small rewards are also collected and swapped together.

### What if rewards pay more than I owe?
The loan closes, your collateral is returned, and the extra goes back to you.

### What happens to rewards that arrive after the loan is closed?
They are forwarded to your wallet.

## Collateral

### Why can I borrow only 20 to 25% against runes?
Runes are volatile and their markets are often thin. A low LTV leaves a large buffer before liquidation and keeps the pool safe for everyone.

### My rune shows "Not accepted yet". Why?
Only listed runes with enough real liquidity can be used as collateral. More runes are added over time.

### How do I lower the risk of an open loan?
Repay part of it. The liquidation price moves down right away.

## Liquidation

### Will I lose all my runes if the price drops?
No. Collateral is sold only in parts, only as much as needed to cover the debt plus a 5% penalty, and the rest is returned to you.

### Can I stop a liquidation?
Yes. Repay part of the debt. Sales stop as soon as the loan is back under the threshold.

## $RUNEFI

### Do I need $RUNEFI to borrow?
No. Everyone can borrow on the Free tier. Holding $RUNEFI gives you a lower rate, a lower or zero opening fee and a higher limit.

### When does a new tier apply?
Right away. Buy in the app and the new tier is applied to your next loan.

## Transparency

### How can I check the numbers?
Every loan wallet is a public address, every transfer is a public transaction, and every loan event is recorded in the [Runefi program](/guide/program). The source code is on [GitHub](https://github.com/Mizd1r/runefi).
