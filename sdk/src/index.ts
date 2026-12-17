import type {
  Amount, ApiErrorBody, Asset, Config, Currency, Loan, LoanEvent, Quote, QuoteRequest,
  RewardRepayment, Stats, UserTier, WalletToken,
} from './types.js';

export * from './types.js';

export const DEFAULT_BASE_URL = 'https://api.runefi.xyz';

/** Error thrown for any non-2xx response. `code` is stable, `message` is user-facing English. */
export class RunefiError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    message: string,
    public readonly details?: Record<string, unknown>,
  ) {
    super(message);
    this.name = 'RunefiError';
  }
}

export interface RunefiClientOptions {
  /** API origin, default https://api.runefi.xyz */
  baseUrl?: string;
  /** user token from `signIn` / `verify`; can be set later with `setToken` */
  token?: string;
  fetch?: typeof fetch;
}

/** Anything that can sign a message with the wallet key (Phantom, Solflare, Backpack, wallet adapters). */
export interface MessageSigner {
  publicKey: { toBase58(): string } | string;
  signMessage(message: Uint8Array): Promise<Uint8Array | { signature: Uint8Array }>;
}

/**
 * Typed client for the public Runefi API.
 *
 * ```ts
 * const runefi = new RunefiClient();
 * const { assets } = await runefi.assets();
 * await runefi.signIn(wallet);                    // wallet signs a login message
 * const quote = await runefi.quote({ mint, collateralAmount: 60000, currency: 'USDC' });
 * ```
 */
export class RunefiClient {
  readonly baseUrl: string;
  private token?: string;
  private readonly f: typeof fetch;

  constructor(opts: RunefiClientOptions = {}) {
    this.baseUrl = (opts.baseUrl ?? DEFAULT_BASE_URL).replace(/\/+$/, '');
    this.token = opts.token;
    this.f = opts.fetch ?? globalThis.fetch.bind(globalThis);
  }

  setToken(token: string | undefined) {
    this.token = token;
  }

  // ---------- public ----------

  health() {
    return this.req<{ ok: boolean; chain: string; time: number }>('GET', '/api/health');
  }

  config() {
    return this.req<Config>('GET', '/api/config');
  }

  /** Accepted collateral with limits, rates per tier and price. */
  assets() {
    return this.req<{ assets: Asset[] }>('GET', '/api/assets');
  }

  /** Public protocol statistics. */
  stats() {
    return this.req<Stats>('GET', '/api/stats');
  }

  prices(mints: string[]) {
    return this.req<{ prices: Record<string, number> }>('GET', `/api/prices?mints=${mints.map(encodeURIComponent).join(',')}`);
  }

  /** $RUNEFI buy quote for `sol` SOL (token mode only). */
  tokenQuote(sol: number) {
    return this.req<{ mint: string; priceUsd: number; out: number; priceImpactBps: number }>('GET', `/api/token/quote?sol=${sol}`);
  }

  // ---------- auth ----------

  nonce(wallet: string) {
    return this.req<{ nonce: string; message: string; expiresAt: number }>('POST', '/api/auth/nonce', { wallet });
  }

  /** `signature` = base58 or base64 of the 64-byte ed25519 signature of `message`. */
  async verify(wallet: string, nonce: string, signature: string) {
    const r = await this.req<{ token: string; expiresAt: number; wallet: string }>('POST', '/api/auth/verify', { wallet, nonce, signature });
    this.token = r.token;
    return r;
  }

  /** Full sign-in: get a nonce, ask the wallet to sign the message, exchange it for a token (7 days). */
  async signIn(signer: MessageSigner) {
    const wallet = typeof signer.publicKey === 'string' ? signer.publicKey : signer.publicKey.toBase58();
    const { nonce, message } = await this.nonce(wallet);
    const out = await signer.signMessage(new TextEncoder().encode(message));
    const sig = out instanceof Uint8Array ? out : out.signature;
    return this.verify(wallet, nonce, toBase64(sig));
  }

  logout() {
    return this.req<{ ok: boolean }>('POST', '/api/auth/logout');
  }

  // ---------- user ----------

  me() {
    return this.req<{ wallet: string; tier: UserTier; loans: { open: number; total: number }; warnings: { loanId: string; health: string; ltvBps: number }[] }>('GET', '/api/me');
  }

  /** `refresh` re-reads $RUNEFI holdings right away (use after a purchase). */
  tier(refresh = false) {
    return this.req<UserTier>('GET', `/api/me/tier${refresh ? '?refresh=1' : ''}`);
  }

  /** The wallet's runes and tokens: accepted or not, balance, value, borrow estimate.
   *  When Solana RPC is busy the answer is still 200 with `partial`, `stale` or `pending` set: call again
   *  (after `retryAfterSec` for `pending`) to get the full list. */
  myTokens() {
    return this.req<{ wallet: string; tier: string; tokens: WalletToken[]; partial?: boolean; stale?: boolean; pending?: boolean; retryAfterSec?: number; message?: string }>('GET', '/api/me/tokens');
  }

  quote(body: QuoteRequest) {
    return this.req<Quote>('POST', '/api/loans/quote', body);
  }

  /** Creates the loan and its loan wallet. Sign and send `depositTx`, then call `confirmDeposit`. */
  openLoan(body: QuoteRequest) {
    return this.req<{ loan: Loan; depositTx: string; memo: string }>('POST', '/api/loans', body);
  }

  confirmDeposit(loanId: string) {
    return this.req<{ loan: Loan }>('POST', `/api/loans/${loanId}/deposit`);
  }

  /** Fresh deposit transaction if the previous blockhash expired. */
  depositTx(loanId: string) {
    return this.req<{ depositTx: string; memo: string }>('POST', `/api/loans/${loanId}/deposit-tx`);
  }

  cancelLoan(loanId: string) {
    return this.req<{ loan: Loan }>('POST', `/api/loans/${loanId}/cancel`);
  }

  loans(status?: 'open' | 'closed') {
    return this.req<{ loans: Loan[] }>('GET', `/api/loans${status ? `?status=${status}` : ''}`);
  }

  loan(loanId: string) {
    return this.req<{ loan: Loan; events: LoanEvent[]; rewards: RewardRepayment[] }>('GET', `/api/loans/${loanId}`);
  }

  /** Unsigned repayment tx. Pass `{ amount }` in loan currency or `{ full: true }`. */
  repayTx(loanId: string, body: { amount: number } | { full: true }) {
    return this.req<{ tx: string; memo: string; amount: Amount; currency: Currency }>('POST', `/api/loans/${loanId}/repay-tx`, body);
  }

  /** Apply a sent repayment by its signature. Debt 0 = collateral is returned automatically. */
  repay(loanId: string, signature: string) {
    return this.req<{ loan: Loan }>('POST', `/api/loans/${loanId}/repay`, { signature });
  }

  /** Optional relay for a signed transaction (base64). */
  submitTx(tx: string) {
    return this.req<{ signature: string }>('POST', '/api/tx/submit', { tx });
  }

  /** Jupiter swap SOL to $RUNEFI (token mode only). */
  buyTokenTx(solAmount: number) {
    return this.req<{ tx: string; expectedOut: number }>('POST', '/api/token/buy-tx', { solAmount });
  }

  // ---------- internals ----------

  private async req<T>(method: string, path: string, body?: unknown): Promise<T> {
    const headers: Record<string, string> = {};
    if (body !== undefined) headers['content-type'] = 'application/json';
    if (this.token) headers.authorization = `Bearer ${this.token}`;
    const res = await this.f(this.baseUrl + path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
    const text = await res.text();
    const json = text ? JSON.parse(text) : {};
    if (!res.ok) {
      const e = (json as ApiErrorBody).error ?? { code: 'http_' + res.status, message: res.statusText };
      throw new RunefiError(res.status, e.code, e.message, e.details);
    }
    return json as T;
  }
}

/** Decode a base64 transaction from the API into bytes for `VersionedTransaction.deserialize` / `Transaction.from`. */
export function txBytes(b64: string): Uint8Array {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

export function toBase64(bytes: Uint8Array): string {
  let s = '';
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s);
}

/** Basis points to percent: 2500 -> 25 */
export const bpsToPct = (bps: number) => bps / 100;

/** Formats an API amount for display. */
export const fmtAmount = (a: Amount, digits = 4) =>
  a.ui === null ? '—' : a.ui.toLocaleString('en-US', { maximumFractionDigits: digits });
