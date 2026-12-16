---
description: Liquidated collateral on Runefi is first offered as a discounted lot to $RUNEFI holders for 3 minutes, and only then sold on the market. How lots are priced, who can buy, and how one transaction swaps your payment for the runes.
---

# Liquidation Market

Liquidations don't hit the chart anymore. Holders buy them first.

When a loan is liquidated, its collateral is no longer dumped straight into the pool. Each chunk is first listed as a **lot** at a discount to the market, and for the first **3 minutes** only **$RUNEFI holders** can buy it. If nobody buys the lot in time, it is sold on the market exactly as before.

Live lots and every past sale: [app.runefi.xyz/liquidations](https://app.runefi.xyz/liquidations).

## How it works

<ol class="rf-steps">
<li><b>A chunk is listed.</b> When liquidation sells the next part of a loan's collateral, that part becomes a lot: the rune, the amount and a fixed price.</li>
<li><b>Holders get the window.</b> For 3 minutes only wallets holding $20+ of $RUNEFI can buy it. Everyone else sees the lot with a "holders only" timer.</li>
<li><b>One transaction.</b> The buyer pays and receives the runes in the same transaction. The first confirmed buyer wins.</li>
<li><b>Not bought?</b> Right after the window the chunk is sold on the market (Jupiter), the same way every liquidation worked before.</li>
</ol>

## Lot price

| | |
|---|---|
| Price | the Jupiter sale quote for the chunk **minus 5%** |
| Never below | what the chunk must repay: the loan's debt and penalty for the last chunk, and never a price that would make the loan's LTV worse |
| Paid in | the loan currency: **USDC** for USDC loans, **SOL** for SOL loans |
| Window | **3 minutes** from listing |
| Market drops during the window | the lot is pulled and sold on the market right away |

The price is fixed when the lot is listed. The page shows the current market value next to it, so you see the discount live.

## Who can buy

| | |
|---|---|
| During the window | wallets holding at least **$20 of $RUNEFI** at the current Jupiter price |
| After the window | nobody: the chunk goes to the market |
| Per lot | the whole lot, one buyer |

Contract address and where to buy $RUNEFI: [$RUNEFI tiers](/guide/tiers#runefi-contract-address).

## Buying a lot

1. Open [Liquidations](https://app.runefi.xyz/liquidations) and connect your wallet.
2. Press **Buy** on a live lot. The lot is reserved for you while you sign (about 30 seconds).
3. Approve the transaction in your wallet. You send USDC or SOL to the loan wallet, and the runes come to your wallet in the same transaction. Network fees are paid by Runefi. If your wallet has never held this rune, the wallet also creates its token account (about 0.002 SOL, refundable when you close it).
4. Done: the lot moves to **Recent lots** with your wallet and the transaction link.

If another holder is already signing for a lot, the button shows it. If they do not finish, the lot opens again in about a minute.

## What it means for borrowers

Nothing changes in how a liquidated loan is settled. The lot money goes to the debt exactly like market proceeds: debt first, then the 5% liquidation penalty to the protocol, and everything left over back to the borrower. The lot price never goes below what the chunk has to repay, so a lot sale is never worse for the borrower than the liquidation rules allow.

What changes for the rune: the collateral of a liquidated loan reaches holders instead of the pool, so it does not push the chart down.

## Check it on-chain

Every lot sale is one Solana transaction from the loan wallet to the buyer, with the memo `runefi:lot:<id>`. Market sales after the window are normal Jupiter swaps from the same loan wallet. Both are listed in **Recent lots** with links.

See also: [Liquidation](/guide/liquidation).
