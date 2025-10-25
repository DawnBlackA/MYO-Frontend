const baseKey = ["beefy"] as const;

export const beefyQueryKeys = {
  all: baseKey,
  vaults: () => [...baseKey, "vaults"] as const,
  apyBreakdown: () => [...baseKey, "apy-breakdown"] as const,
  tokenPrices: () => [...baseKey, "token-prices"] as const,
  lpPrices: () => [...baseKey, "lp-prices"] as const,
  boosts: () => [...baseKey, "boosts"] as const,
  pointsStructures: () => [...baseKey, "points-structures"] as const,
  tvl: () => [...baseKey, "tvl"] as const,
};
