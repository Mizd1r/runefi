// Open a loan against an Etchy rune with a browser wallet (Phantom / Solflare / Backpack).
// Build with your bundler of choice; @solana/web3.js is only needed to deserialize the transactions.
import { Transaction, VersionedTransaction } from '@solana/web3.js';
import { RunefiClient, txBytes } from '@runefi/sdk';

type Wallet = {
  publicKey: { toBase58(): string };
  signMessage(m: Uint8Array): Promise<{ signature: Uint8Array } | Uint8Array>;
  signAndSendTransaction(tx: Transaction | VersionedTransaction): Promise<{ signature: string }>;
};

export async function borrow(wallet: Wallet, runeMint: string, amount: number) {
  const runefi = new RunefiClient();
  await runefi.signIn(wallet);

  // 1. Quote: max loan, fee, APR, liquidation price, expected rewards
  const quote = await runefi.quote({ mint: runeMint, collateralAmount: amount, currency: 'USDC' });
  if (!quote.ok) throw new Error('Cannot borrow: ' + quote.errors.join(', '));
  console.log(`You receive ${quote.receive.ui} USDC at ${quote.aprBps / 100}% APR`);
  console.log(`Liquidation price: $${quote.liquidationPriceUsd}`);

  // 2. Create the loan and its own loan wallet
  const { loan, depositTx } = await runefi.openLoan({ mint: runeMint, collateralAmount: amount, currency: 'USDC' });

  // 3. Send the runes to the loan wallet (you sign it)
  const bytes = txBytes(depositTx);
  const tx = (() => { try { return VersionedTransaction.deserialize(bytes); } catch { return Transaction.from(bytes); } })();
  await wallet.signAndSendTransaction(tx);

  // 4. Confirm: the pool sends the loan to your wallet
  for (let i = 0; i < 15; i++) {
    try {
      const { loan: l } = await runefi.confirmDeposit(loan.id);
      console.log('Loan', l.id, l.status, 'loan wallet', l.loanWallet);
      return l;
    } catch (e: any) {
      if (e.code !== 'deposit_not_found') throw e;
      await new Promise((r) => setTimeout(r, 2000));
    }
  }
  throw new Error('Deposit not seen yet, it will be picked up automatically');
}
