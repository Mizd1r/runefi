---
description: Rune Listings let an Etchy rune become collateral on Runefi. The fee is $250 in $RUNEFI, burned from your wallet. How to apply, what we check and what happens next.
---

# Rune Listings

Rune Listings is how a new Etchy rune becomes collateral on Runefi. Once a rune is listed, its holders can borrow USDC or SOL against it without selling, and their loans are repaid by the rune's own Etchy rewards.

Anyone can apply, but it is made for **rune creators and communities** who want their holders to have this option.

## What a rune needs

- It is an **Etchy rune with a Solana token** (bridged to Solana).
- Its pool has real liquidity: **from $25,000**.
- Etchy rewards of the rune go **to holders**. Only then can a loan wallet earn rewards and repay itself.

The first two are checked automatically when you apply. The reward mode and the market itself are checked by the team during review.

## The fee: $250 in $RUNEFI, burned

| | |
|---|---|
| Listing fee | **$250** paid in $RUNEFI |
| Amount | set in $RUNEFI at the current price when you submit the application; the app shows the exact number |
| Payment | the tokens are **burned** straight from your wallet, nobody receives them |
| Refund | none, also if the rune is not approved |

The burn is a regular Solana transaction from your wallet. It carries a memo with your application id, so anyone can check it on an explorer, and it lowers the $RUNEFI supply.

You need the fee amount of $RUNEFI in the wallet you apply with. Contract address and where to buy: [$RUNEFI tiers](/guide/tiers#runefi-contract-address).

## How to apply

<ol class="rf-steps">
<li><b>Open the Rune Listings page.</b> Go to <a href="https://app.runefi.xyz/listing">app.runefi.xyz/listing</a> and connect your wallet.</li>
<li><b>Fill in the form.</b> Paste the Solana address of the rune, add your X or Telegram so we can reach you, and anything we should know (optional). Press <b>Submit application</b>.</li>
<li><b>Pay and burn.</b> The application appears under <b>Your applications</b> as <b>Awaiting payment</b>. Press <b>Pay and burn</b> and sign the burn in your wallet. If there is not enough $RUNEFI in the wallet, the app tells you before anything is signed.</li>
<li><b>Wait for review.</b> When the burn is confirmed, the status changes to <b>In review</b>. Review takes up to a few days.</li>
</ol>

There can be only one open application per rune. If someone already applied for your rune, the app says so.

## What happens next

- **Listed.** The rune appears in <b>Runes you can borrow against</b> and in the borrow form. It starts with conservative limits: up to **20% LTV** and small caps per loan and in total. Limits can grow with liquidity and a clean loan history.
- **Not approved.** The status shows <b>Not approved</b> with a short reason. The burned fee is not returned. You can apply again later, for example after liquidity grows.

## Moderation

Listing is not an endorsement of a rune and not a promise about its price.

- We may reject a rune whose liquidity looks thin or one-sided, whose rewards do not go to holders, or whose market looks manipulated.
- A listed rune can be **paused** later if its liquidity drops or its price behaves abnormally. A pause stops new loans against it. Open loans are not closed by a pause and keep the protection described in [Liquidation](/guide/liquidation).
- Collateral of every rune is valued the same careful way: the lowest of the spot price, the 1-hour average and the real price of selling the whole position. See [Collateral and LTV](/guide/collateral-and-ltv).

Questions about an application: write to [Runefi on X](https://x.com/getrunefi).
