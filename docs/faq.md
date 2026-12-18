# FAQ

## General

### Do I have to sell my runes?
No. That is the point of Runefi. Your runes are locked on a loan wallet and come back to you in full when the loan is repaid.

### Which wallets work?
Any Solana wallet: Phantom, Solflare, Backpack.

### Which currencies can I borrow?
USDC or SOL. You choose when opening the loan; the loan is repaid in the same currency.

### How much can I borrow right now?
During the beta, up to $30 per loan and $30 of total debt per wallet, with up to 3 open loans. Tier limits apply after the beta. See [Limits](/guide/how-to-borrow#limits).

### Is there a minimum loan duration or an early repayment fee?
No. Repay any part at any time.

## Rewards

### Does my loan wallet really get Etchy rewards?
Yes, for runes in the **To holders** mode. A loan wallet is a regular Solana wallet, and Etchy pays it like any other holder with at least $20 of the rune. Each reward and repayment is visible in the loan history with its transactions.

### Why has no reward arrived yet?
Etchy runs a round once $200 of new fees has come in for that rune, every one to three hours for an active rune and less often for a quiet one. It pays a wallet once it is owed at least 100 sats, so a smaller loan collects over a few rounds before its first payout. Runefi then swaps rewards together once they reach about $0.25. The loan form shows when to expect the first reward repayment.

### What if rewards pay more than I owe?
The loan closes, your collateral is returned, and the extra goes back to you.

### What happens to rewards that arrive after the loan is closed?
They are forwarded to your wallet.

### Can rewards keep working after the loan is repaid?
Yes, with [Auto-Stack](/guide/auto-stack). Switch it on in the borrow form: when the debt reaches zero, your runes stay in the loan wallet and every new reward buys more of the same rune. Withdraw the bag any time.

### Can I get my rewards upfront?
Yes, with [Reward Advance](/guide/reward-advance). Runefi pays the next 30 days of your rune's Etchy rewards now in USDC (45 days for Holders, 60 for Pro), 0% for the term, 5% fee. Rewards repay it as they arrive; if they come in lower, the rest becomes a regular loan after the term.

## Collateral

### Why can I borrow only 20 to 25% against runes?
Runes are volatile and their markets are often thin. A low LTV leaves a large buffer before liquidation and keeps the pool safe for everyone.

### My rune shows "Not accepted yet". Why?
Only listed runes with enough real liquidity can be used as collateral. More runes are added over time.

### How do I get a rune listed?
Apply on the Rune Listings page of the app. The fee is $250 in $RUNEFI, burned from your wallet, and the team reviews the rune within a few days. See [Rune Listings](/guide/rune-listings).

### Can I borrow against a memecoin?
Yes, against a pump.fun coin that graduated to a pool with at least $150,000 of liquidity, a 72-hour-old pool and a $1M market cap, with no freeze or mint authority. Paste its address on the Borrow page and the app checks it in seconds. These loans go up to 15% LTV with smaller limits. See [Memecoin Loans](/guide/memecoins).

### How do I lower the risk of an open loan?
Repay part of it. The liquidation price moves down right away.

## Liquidation

### Will I lose all my runes if the price drops?
No. Collateral is sold only in parts, only as much as needed to cover the debt plus a 5% penalty, and the rest is returned to you.

### Can I stop a liquidation?
Yes. Repay part of the debt. Sales stop as soon as the loan is back under the threshold.

## Shorts

### Can I bet on a rune going down?
Yes, with [Rune Shorts](/guide/shorts). Deposit USDC, Runefi borrows the rune from a lending pool and sells it; when you close, the runes are bought back and you keep the difference. Up to $30 per wallet, runes with $100K+ liquidity only.

### Can I earn on runes I hold?
Lend them to a pool on the Lend runes tab and earn interest from shorts, paid in the same rune. Lent runes don't earn Etchy rewards while lent.

### When is a short liquidated?
When the USDC it holds falls below 1.3x the value of the runes it owes (at open it is 2x). The check uses the 10-minute median price, so one pumped candle does not liquidate anyone. Runes are bought back in parts with a 3% penalty, and the rest of the USDC goes to your wallet. See [Rune Shorts](/guide/shorts#liquidation).

## $RUNEFI

### Do I need $RUNEFI to borrow?
No. Everyone can borrow on the Free tier. Holding $RUNEFI gives you a lower rate, a lower or zero opening fee and a higher limit.

### When does a new tier apply?
Right away. Buy in the app and the new tier is applied to your next loan.

### What is the $RUNEFI contract address and where do I buy it?
`DsS9kavAZrHmsNNEJWSZ65kBBJSbrRXWZMjBVBAzpump`. Buy it with SOL in the app or [on Jupiter](https://jup.ag/swap/SOL-DsS9kavAZrHmsNNEJWSZ65kBBJSbrRXWZMjBVBAzpump). Check the full address: copies with the same name can exist. More in [$RUNEFI tiers](/guide/tiers#runefi-contract-address).

## Transparency

### How can I check the numbers?
Every loan wallet is a public address, every transfer is a public transaction, and every loan event is recorded in the [Runefi program](/guide/program). The source code is on [GitHub](https://github.com/Mizd1r/runefi).
