export type BeefyVaultType =
  | "standard"
  | "gov"
  | "cowcentrated"
  | "erc4626";

export type BeefyVaultStatus = "active" | "paused" | "eol";

export interface BeefyVault {
  id: string;
  name: string;
  chain: string;
  type: BeefyVaultType;
  status: BeefyVaultStatus;
  platformId: string;
  strategyTypeId?: string;
  token: string;
  tokenAddress?: string | null;
  tokenDecimals: number;
  depositTokenAddresses?: string[];
  earnedToken: string;
  earnedTokenAddress: string;
  earnedTokenDecimals?: number;
  earnedOracleId?: string;
  earnContractAddress: string;
  oracle: "tokens" | "lps";
  oracleId: string;
  tokenProviderId?: string;
  tokenAmmId?: string;
  assets?: string[];
  risks?: string[];
  addLiquidityUrl?: string;
  removeLiquidityUrl?: string;
  createdAt: number;
  retiredAt?: number;
  pricePerFullShare?: number;
  strategy?: string;
  lastHarvest?: number;
  totalSupply?: number;
  [key: string]: unknown;
}

export type BeefyVaultList = BeefyVault[];

export interface BeefyApyBreakdown {
  totalApy?: number;
  vaultApr?: number;
  tradingApr?: number;
  vaultApy?: number;
  compoundingsPerYear?: number;
  beefyPerformanceFee?: number;
  lpFee?: number;
}

export type BeefyApyBreakdownMap = Record<string, BeefyApyBreakdown>;

export type BeefyPriceMap = Record<string, number>;

export interface BeefyBoostApr {
  id: string;
  chainId: string;
  apr?: number;
  [key: string]: unknown;
}

export type BeefyBoostAprMap = Record<string, BeefyBoostApr>;

export interface BeefyPointsStructure {
  id: string;
  displayName: string;
  description?: string;
  multiplier?: number;
  [key: string]: unknown;
}

export type BeefyPointsStructureMap = Record<string, BeefyPointsStructure>;

export type BeefyTvlMap = Record<string, Record<string, number>>;

export type BeefySafetyRating = "High" | "Medium" | "Low" | "Unknown";
