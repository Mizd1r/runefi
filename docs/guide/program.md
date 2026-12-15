# Program and verify

The **Runefi registry** is a Solana program that keeps a public record of every Runefi loan and everything that happens to it. Anyone can read it and check the numbers the app shows, for example the total repaid by Etchy rewards.

## Addresses

| | Address |
|---|---|
| Program (mainnet) | <span class="rf-kv">published at mainnet deployment</span> |
| Program (devnet) | <span class="rf-kv">published after devnet deployment</span> |
| Source | [github.com/Mizd1r/runefi/tree/main/program](https://github.com/Mizd1r/runefi/tree/main/program) |

## What it records

**Loan account**, one per loan:

- loan wallet (the address that holds the collateral),
- borrower,
- collateral mint and amount,
- loan currency and principal,
- totals: repaid by rewards, repaid manually, liquidated,
- status: active, closed, liquidated.

**Events**, written as the loan lives:

| Event | When |
|---|---|
| Loan opened | Collateral confirmed and the loan sent |
| Reward repayment | An Etchy reward was swapped and repaid debt |
| Manual repayment | The borrower repaid |
| Liquidation | A part of the collateral was sold |
| Runes returned | Collateral sent back to the borrower |

The program is written by the Runefi backend through a single authority key. The collateral itself stays on the loan wallets (see [why](/guide/architecture#why-a-wallet-per-loan-not-a-program-vault)); the program is the public ledger that makes every loan auditable by anyone.

## Verified build

The deployed program is built reproducibly from this repository, so anyone can check that the bytes on-chain match the public source.

```bash
# install the verifier
cargo install solana-verify

# check the on-chain program against the repository
solana-verify verify-from-repo \
  --program-id <PROGRAM_ID> \
  https://github.com/Mizd1r/runefi \
  --mount-path program \
  --library-name runefi_registry
```

The verification status is also visible on [OtterSec verify](https://verify.osec.io) and on Solana explorers as a *verified build* badge.
