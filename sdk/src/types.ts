/** Amount returned by the API: `raw` in base units (string), `ui` for display only. */
export interface Amount {
  raw: string;
  ui: number | null;
}

export type Currency = 'USDC' | 'SOL';
export type AssetKind = 'rune' | 'top' | 'meme';
export type Health = 'healthy' | 'warning' | 'liquidatable';

export type LoanStatus =
  | 'awaiting_deposit'
  | 'disbursing'
  | 'disburse_failed'
  | 'active'
  | 'liquidating'
  | 'closing'
  | 'closed'
  | 'liquidated'
  | 'expired'
  | 'cancelled';

export interface Tier {
  id: string;
  name: string;
  minUsd: number;
  aprBps: number;
  openFeeBps: number;
  maxLoanUsd: number;
}

export interface Config {
  paused: boolean;
  pausedMessage: string | null;
  chain: 'solana' | 'mock';
  currencies: { symbol: Currency; mint: string; decimals: number }[];
  tiers: Tier[];
  token: { mode: 'beta' | 'token'; mint: string | null; buyEnabled: boolean; buybackBps: number };
  loan: { quoteTtlSec: number; depositTimeoutMin: number; maxActiveLoansPerUser: number };
  features: Record<string, boolean>;
  devMode: boolean;
}

export interface Asset {
  mint: string;
  symbol: string;
  name: string;
  logo: string;
  kind: AssetKind;
  decimals: number;
  tokenProgram: 'spl' | 'token2022';
  /** true = Etchy rune whose rewards repay the loan automatically */
  autoRepay: boolean;
  rewardMint?: string;
  paused: boolean;
  ltvBps: number;
  warnBps: number;
  liqBps: number;
  minCollateralUsd: number;
  maxLoanUsd: number;
  aprByTier: Record<string, number>;
  expectedRewardsAprBps: number;
  priceUsd: number | null;
}

export interface Stats {
  totalLoans: number;
  activeLoans: number;
  totalIssuedUsd: number;
  repaidByRewardsUsd: number;
  buybacks: unknown;
  updatedAt: number;
}

export interface QuoteRequest {
  mint: string;
  /** collateral amount in UI units, e.g. 60000 */
  collateralAmount: number;
  currency: Currency;
  /** loan amount in UI units; null or omitted = maximum */
  principal?: number | null;
}

export type QuoteError =
  | 'paused'
  | 'asset_paused'
  | 'currency_disabled'
  | 'collateral_below_minimum'
  | 'principal_above_max'
  | 'principal_below_minimum'
  | 'principal_zero'
  | 'max_principal_zero'
  | 'no_price'
  | 'no_liquidity'
  | 'pool_limit_reached'
  | 'asset_limit_reached'
  | 'collateral_amount_zero'
  | 'no_currency_price';

export interface Quote {
  ok: boolean;
  errors: QuoteError[];
  asset: Asset;
  currency: Currency;
  collateral: Amount;
  tier: { id: string; name: string; source: string };
  /** conservative value: min(spot, 1h average, real sale quote for the full size) */
  collateralValueUsd: number;
  effectivePriceUsd: number;
  prices: { spotUsd: number; twapUsd: number; depthValueUsd: number };
  currencyUsd: number;
  maxPrincipal: Amount;
  principal: Amount;
  openFee: Amount;
  receive: Amount;
  aprBps: number;
  ltvBps: number;
  liquidationPriceUsd: number;
  warnPriceUsd: number;
  expectedRewardsUsdPerYear: number;
  estDaysToRepayByRewards: number | null;
  limits: { assetLeftUsd: number; poolCapLeftUsd: number; poolCashUsd: number };
}

export interface Loan {
  id: string;
  status: LoanStatus;
  paused: boolean;
  asset: Pick<Asset, 'mint' | 'symbol' | 'name' | 'logo' | 'kind' | 'decimals' | 'autoRepay'>;
  currency: Currency;
  /** the loan's own wallet, holds the collateral */
  loanWallet: string;
  collateral: Amount;
  principalInitial: Amount;
  debt: { principal: Amount; interest: Amount; total: Amount; usd: number };
  openFee: Amount;
  aprBps: number;
  tierId: string;
  repaidByRewards: Amount;
  repaidManually: Amount;
  health: Health;
  ltvBps: number;
  thresholds: { ltvBps: number; warnBps: number; liqBps: number };
  collateralValueUsd: number;
  priceUsd: number;
  liquidationPriceUsd: number;
  warnPriceUsd: number;
  expectedRewardsUsdPerYear: number;
  lastRewardAt: number | null;
  depositDeadline: number | null;
  closeReason: string | null;
  createdAt: number;
  openedAt: number | null;
  closedAt: number | null;
  updatedAt: number;
}

export interface LoanEvent {
  id: number;
  ts: number;
  type: string;
  amount: string | null;
  currency: string | null;
  txSig: string | null;
  data: Record<string, unknown> | null;
}

export interface RewardRepayment {
  ts: number;
  rewardMint: string;
  rewardAmount: string;
  rewardUsd: number;
  outAmount: string;
  interestPaid: string;
  principalPaid: string;
  excess: string;
  swapSig: string | null;
  settleSig: string | null;
  status: string;
  currency: Currency;
}

export interface UserTier {
  mode: 'beta' | 'token';
  tokenMint: string | null;
  tier: Tier;
  source: string;
  tokenBalanceUi?: number;
  tokenPriceUsd?: number;
  holdingsUsd?: number;
  nextTier?: { id: string; name: string; minUsd: number; needUsd: number } | null;
}

export interface WalletToken {
  mint: string;
  accepted: boolean;
  isEtchyRune: boolean;
  asset?: Asset;
  balance: Amount;
  valueUsd?: number;
  maxBorrowUsdEstimate?: number;
  meetsMinimum?: boolean;
}

export interface ApiErrorBody {
  error: { code: string; message: string; details?: Record<string, unknown> };
}
