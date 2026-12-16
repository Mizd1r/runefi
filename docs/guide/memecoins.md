---
description: Borrow USDC or SOL against a pump.fun coin that graduated to a deep pool. Which coins pass the automatic check, LTV 15%, limits, risks and how liquidation works.
---

# Memecoin Loans

You can borrow USDC or SOL against a **pump.fun coin** without selling it. Paste the coin address in the app, Runefi checks the coin automatically, and if it passes, the coin becomes collateral right away.

Memecoins move fast, so these loans have a lower LTV and smaller limits than loans against runes.

## Which coins pass

A coin is accepted when all of these are true at the moment of the check:

| Check | Needs |
|---|---|
| Origin | launched on **pump.fun** |
| Graduated | left the pump.fun curve and trades in a pool (PumpSwap, Raydium or Meteora) |
| Pool liquidity | from **$150,000** |
| Pool age | at least **72 hours** since the pool was created |
| Market cap | from **$1,000,000** |
| Freeze authority | none, nobody can freeze holders' tokens |
| Mint authority | none, nobody can mint more supply |
| Sale impact | selling a full-size collateral position (about $667) moves the price **3% or less** |

If a coin does not pass, the app shows every reason with the coin's own numbers, for example *Pool liquidity $42K, needs $150K; Pool is 26 h old, needs 72 h*. You can check the same coin again later.

Accepted coins show up in the borrow form with a **Memecoin** badge and under **Accepted now**, so other users can pick them without pasting the address.

## How to borrow

<ol class="rf-steps">
<li><b>Open Borrow.</b> Go to <a href="https://app.runefi.xyz/borrow">app.runefi.xyz/borrow</a> and connect your wallet.</li>
<li><b>Check the coin.</b> In <b>Borrow against a pump.fun coin</b> paste the coin address (CA) and press <b>Check</b>. pump.fun coins in your wallet are offered as one-tap buttons.</li>
<li><b>Choose the amount.</b> If the coin is accepted, it is selected in the form below. Enter how many coins to put up and pick USDC or SOL. The quote shows the loan, interest and liquidation price.</li>
<li><b>Confirm.</b> The rest works like any Runefi loan: your coins go to a fresh wallet made only for this loan, and the loan is sent to your wallet. See <a href="/guide/how-to-borrow">How to take a loan</a>.</li>
</ol>

## LTV and interest

| | Memecoin loan |
|---|---|
| Max loan to value | **15%** |
| Warning | at 22% LTV |
| Liquidation | at **30%** LTV |
| Interest | your tier rate **+10 points**: 25% APR on Free, 22% on Holder, 19% on Pro |
| Open fee | as for other loans, by your [$RUNEFI tier](/guide/tiers) |
| Repays itself | no, memecoins pay no Etchy rewards, you repay yourself |

Example: $200 of a coin lets you borrow up to $30 (15%). If the coin's value falls to $100, the LTV reaches 30% and liquidation starts.

## Limits

| | |
|---|---|
| Min collateral | **$20** |
| One loan | up to **$100**, and never above the general per-wallet limit (now **$30** per wallet for all loans together) |
| One coin, all users | **$500** of loans |
| All memecoins together | **$2,000** of loans |

When a limit is reached, the form says so and new loans open again as loans are repaid.

## Re-checks

Every accepted coin is checked again **every 6 hours** with the same rules. If it no longer passes, for example liquidity left the pool, **new loans against it are paused**. Open loans are not closed by a pause, they keep running and keep the liquidation protection below. The coin comes back by itself when it passes again.

For open loans the team is also alerted when selling the collateral would move the price more than 3%.

## Liquidation

Liquidation works the same way as for other collateral, see [Liquidation](/guide/liquidation):

- The coin is valued carefully: the lowest of the spot price, the 1-hour average and a real quote for selling the whole position.
- At 30% LTV the collateral is sold **in small parts** (about $100 each) through Jupiter, only as much as needed to close the debt plus a 5% penalty.
- Whatever is left of your coins comes back to your wallet.

## Risks

- **Price.** Memecoins can lose most of their value in hours. A 50% drop from the start is enough to reach liquidation.
- **Liquidity.** A pool that is deep today can be pulled tomorrow. Then selling the collateral costs more and less comes back to you.
- **Pause.** A coin can stop passing the re-check. You keep your loan, but cannot open a new one against that coin.
- **Not an endorsement.** Passing the check means the market is deep enough to lend against, not that the coin is a good buy.

More in [Risks in plain words](/risks).
