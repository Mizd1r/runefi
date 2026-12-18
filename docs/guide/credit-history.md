# Credit history

Runefi remembers how you handle your loans. Borrowers who repay well get **higher limits and lower rates** over time.

## How it builds up

Your credit history is tied to your wallet and is built from your past loans. Your credit score is the number of loans you repaid on time:

- **A loan counts as on time** when it is repaid in full (manually, by rewards, or both) without liquidation, at least **24 hours** after opening, with at least **$10** borrowed.
- **Each on-time loan adds 1** to your score. Smaller or shorter loans do not count.
- **Each liquidation takes 2** off your score (it never goes below 0).

Because every loan and repayment is recorded on-chain in the [Runefi program](/guide/program), your history is public and anyone can verify it.

## What you get

As your score grows you move up credit levels. Each level adds to what your [$RUNEFI tier](/guide/tiers) gives you:

| Level | On-time loans | Interest rate | Maximum loan |
|---|---|---|---|
| New | 0 | tier rate | tier limit |
| Bronze | 1 | 1 point lower | +10% |
| Silver | 3 | 2 points lower | +25% |
| Gold | 6 | 3 points lower | +50% |

For example, a Holder at Silver borrows at 10% APR instead of 12%, with a maximum loan of $625 instead of $500. The beta limit of $30 per loan applies on every level.

Your current level, the next level and what it unlocks are shown on your profile in the app.

## Leaderboard

The public leaderboard ranks borrowers by their record: loans repaid, volume repaid and how much of it rewards repaid. Wallet addresses are shortened, and only on-chain data is shown.
