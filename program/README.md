# Runefi Registry

Public on-chain registry of Runefi loans on Solana.

Program ID (mainnet and devnet): `RuneQKH5ABvdfMzhrhCdHP2APKTmCk7pysEBF5toLtA`

Runefi lends SOL/USDC against Etchy runes. Etchy pays holder rewards (WBTC) only to regular wallets, not to program accounts, so each loan's collateral stays on its own regular loan wallet. This program records the full life of every loan on-chain, so anyone can check that a loan was paid back by Etchy rewards and see protocol stats without trusting the Runefi backend:

- loan opened: loan wallet, borrower, collateral mint and amount, principal, currency;
- repaid by Etchy rewards (amount repaid + rewards received);
- repaid manually;
- liquidation (proceeds + collateral sold);
- collateral added;
- closed: repaid / liquidated / cancelled, with collateral returned to the borrower.

Every event carries a 64-byte `proof`: the signature of the real transfer or swap transaction, so each number can be traced to an actual transaction. Events are also emitted to transaction logs (`sol_log_data`, tag `RFEV`).

Only the registry `authority` (the Runefi backend key) can write. The authority can be rotated by the current authority or by the program upgrade authority.

## Accounts

| Account | Seeds | Size |
|---|---|---|
| Registry | `["registry"]` | 256 bytes: authority, loan counters, per-currency totals (issued, repaid by rewards, repaid manually, repaid by liquidation) |
| Loan | `["loan", loan_wallet]` | 208 bytes: see `src/state.rs` |

## Instructions

| # | Name | Signer |
|---|---|---|
| 0 | Initialize { authority } | program upgrade authority |
| 1 | SetAuthority { new_authority } | authority or upgrade authority |
| 2 | OpenLoan { currency, flags, loan_id, collateral, principal, proof } | authority |
| 3 | RecordEvent { kind, amount, aux, proof } | authority |
| 4 | CloseLoan { status, collateral_returned, proof } | authority |

Byte layouts are in `programs/runefi-registry/src/state.rs`. A TypeScript client (instruction builders, decoders, log parser) is in the Runefi app: `app/src/chain/registry.ts`.

## Build

Built with [pinocchio](https://github.com/anza-xyz/pinocchio), no Anchor, to keep the program small (about 20 KB).

```bash
cargo build-sbf --arch v3
```

Verifiable build (Docker, pinned image from `[workspace.metadata.cli]`):

```bash
solana-verify build --cargo-build-sbf-args="--arch v3"
solana-verify get-executable-hash target/deploy/runefi_registry.so
solana-verify get-program-hash -u mainnet-beta RuneQKH5ABvdfMzhrhCdHP2APKTmCk7pysEBF5toLtA
```

## Tests

On-chain tests run against a real Agave runtime (`solana-test-validator`) with the built `.so`: `app/test/registry.test.ts` (`npm test` in `app/`).

## License

MIT
