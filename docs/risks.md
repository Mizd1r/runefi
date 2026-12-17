# Risks in plain words

Borrowing against crypto is useful, and it comes with risks. Here they are, without fine print.

### The price can fall
If your collateral loses value, your loan gets closer to liquidation. If it reaches the threshold, part of your collateral is sold. You keep the rest, but you no longer have the sold part.

**What helps:** borrow less than the maximum, watch the warning banner, repay a part when the price drops.

### Rewards can change
Etchy decides how much a rune pays and how. Rewards can go down, rules can change, and a rune can stop paying. Your loan then works like a regular loan: you repay it yourself.

**What helps:** treat rewards as a bonus that speeds up repayment, not a guarantee.

### Interest keeps running
Interest accrues every second. If rewards are smaller than interest, the debt grows slowly.

**What helps:** the loan page shows your debt live; repay whenever you like, with no fees for early repayment.

### Thin markets
Some runes trade in small pools. A sale in a thin pool moves the price. That is why rune LTVs are low, why collateral is valued at the real sale price, and why liquidations sell small parts with pauses.

### Loan wallets are held by Runefi
To receive Etchy rewards, collateral sits on regular wallets whose keys Runefi holds, not in a program vault. Runefi protects these keys and the code allows collateral to leave only back to you or to a liquidation swap, and every move is public. Still, you are trusting Runefi to operate this correctly.

### Smart contract and infrastructure
Runefi depends on Solana, Jupiter, Etchy and its own servers. An outage at any of them can delay rewards, repayments or the return of collateral. Delays do not change what you owe or what you own.

### Reward Advance: rewards can come in lower
The advance is sized on expected Etchy rewards. If rewards do not cover it by the end of the term plus 3 days, the rest becomes a regular loan with interest. [Reward Advance](/guide/reward-advance)

### Memecoin Loans: fast prices
Memecoins can lose most of their value in hours, so the LTV is 15% and liquidation starts at 30%. A pool that is deep today can be pulled tomorrow. [Memecoin Loans](/guide/memecoins)

### runeUSD: USDC out depends on the reserve
runeUSD always counts as $1 when you repay a vault, but swapping it back to USDC is paid from the PSM reserve and can be limited to what is in it. [runeUSD](/guide/runeusd)

### Rune Shorts: losses when the rune goes up
A short loses money when the rune rises, and a squeeze in a thin pool can liquidate it fast. Lent runes earn no Etchy rewards while lent, and a withdrawal can wait in a queue until shorts close. [Rune Shorts](/guide/shorts)

### Liquidation Market: price after you buy
A lot is priced below the market at the moment of listing. After you buy, the rune can keep falling, and the runes are yours with that risk. [Liquidation Market](/guide/liquidation-market)

### Your wallet is your responsibility
Keep your seed phrase safe. Check what you sign. Runefi will never ask for your private key.

---

Only borrow what you are comfortable managing, and only against assets you would keep anyway.
