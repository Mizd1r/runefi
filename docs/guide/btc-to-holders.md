---
description: 30% of the interest and fees Runefi borrowers pay is swapped to Bitcoin (WBTC) and sent to $RUNEFI holders every 6 hours. Who gets paid, how the share is counted, and how to check every payout on-chain.
---

# BTC to holders

Part of what borrowers pay on Runefi goes back to the people who hold $RUNEFI, in real Bitcoin.

**30% of loan interest, opening fees, liquidation penalties and runeUSD fees** is swapped to Bitcoin (WBTC on Solana) and sent to $RUNEFI holders **every 6 hours**. The source is live loan volume: the more people borrow against their runes, the more Bitcoin goes to holders.

Live numbers, every round and your own sats: [app.runefi.xyz/btc](https://app.runefi.xyz/btc).

## Who gets paid

| | |
|---|---|
| Minimum | **$20** of $RUNEFI in your wallet, at the current price |
| Round | every **6 hours** |
| Your share | proportional to your **average balance during the round** |
| Max per wallet | **15%** of one round, the rest goes to other holders |
| Smallest payout | **100 sats**, smaller amounts carry over to the next round |
| Not included | liquidity pools and the pump.fun curve, Runefi wallets, wallets holding more than 4% of supply |

You do not need to stake, claim or sign anything. Hold $RUNEFI in a normal Solana wallet and the Bitcoin arrives in the same wallet.

Contract address and where to buy: [$RUNEFI tiers](/guide/tiers#runefi-contract-address).

## How your share is counted

Runefi checks every $RUNEFI balance **every 10 minutes** during the round. Your share is based on the average of all those checks, so a wallet that held the whole round gets its full weight, and a wallet that bought ten minutes before the payout gets only a small part of it.

Buying right before a payout and selling right after does not work. Holding does.

## Where the Bitcoin comes from

<ol class="rf-steps">
<li><b>Borrowers pay.</b> Interest and fees on loans and runeUSD vaults go to the protocol. 30% of it is set aside for holders in the protocol's revenue journal, 20% goes to $RUNEFI buyback and burn.</li>
<li><b>Swap to Bitcoin.</b> At the end of each round the holders' part moves to a separate distributor wallet and is swapped to WBTC on Jupiter.</li>
<li><b>Payout.</b> The distributor sends WBTC to every holder in the round, several transfers per transaction. Each transaction carries a memo with the round number.</li>
</ol>

Loan principal and the USDC that funds loans are never used for payouts. Only the protocol's share of what borrowers paid goes to holders.

If a round collects less than $10, it is not paid out on its own: the amount waits and goes out with the next round.

## Small amounts and new wallets

Payouts start from **100 sats**. If your share of a round is smaller, it is saved for you and added to the next rounds until it reaches 100 sats.

The first payout to a wallet that has never held WBTC also creates its WBTC token account, which costs a small Solana rent. Runefi pays that rent, so a new wallet gets its first payout once its saved share is a few times larger than the rent. Until then it keeps accruing.

## Check every payout

- The [BTC to holders page](https://app.runefi.xyz/btc) lists every round with its transactions and shows the distributor wallet.
- Every payout transaction has the memo `runefi:btc-holders:r<round>`, so you can find it on any Solana explorer.
- Connect your wallet on the page to see what you have received and what is waiting for the next payout.
