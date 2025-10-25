import {
  BeefyApyBreakdownMap,
  BeefyBoostAprMap,
  BeefyPriceMap,
  BeefyTvlMap,
  BeefyVault,
  BeefyVaultList,
} from "./types";

export interface BeefyVaultWithMetrics extends BeefyVault {
  totalApy?: number;
  vaultApr?: number;
  tradingApr?: number;
  boostApr?: number;
  tvlUsd?: number;
  dailyYieldUsd?: number;
  priceUsd?: number;
}

export type BeefyVaultMetricsList = BeefyVaultWithMetrics[];

const toFiniteNumber = (value: unknown): number | undefined => {
  if (value === null || value === undefined) {
    return undefined;
  }
  const num = Number(value);
  if (!Number.isFinite(num)) {
    return undefined;
  }
  return num;
};

const flattenTvlMap = (tvlMap?: BeefyTvlMap) => {
  if (!tvlMap) return {};
  return Object.values(tvlMap).reduce<Record<string, number>>((acc, chainVaults) => {
    Object.entries(chainVaults).forEach(([vaultId, tvl]) => {
      const numeric = toFiniteNumber(tvl);
      if (numeric !== undefined) {
        acc[vaultId] = numeric;
      }
    });
    return acc;
  }, {});
};

export const buildVaultMetrics = ({
  vaults,
  apyBreakdown,
  tokenPrices,
  tvlMap,
  boosts,
}: {
  vaults?: BeefyVaultList;
  apyBreakdown?: BeefyApyBreakdownMap;
  tokenPrices?: BeefyPriceMap;
  tvlMap?: BeefyTvlMap;
  boosts?: BeefyBoostAprMap;
}): BeefyVaultMetricsList => {
  if (!vaults || vaults.length === 0) {
    return [];
  }

  const flatTvl = flattenTvlMap(tvlMap);

  return vaults.map(vault => {
    const apy = apyBreakdown?.[vault.id];
    const price = toFiniteNumber(tokenPrices?.[vault.earnedOracleId || vault.oracleId]);
    const tvlUsd = toFiniteNumber(flatTvl[vault.id]);

    const totalApy = toFiniteNumber(apy?.totalApy);
    const vaultApr = toFiniteNumber(apy?.vaultApr);
    const tradingApr = toFiniteNumber(apy?.tradingApr);
    const vaultApy = toFiniteNumber(apy?.vaultApy);
    const compoundingsPerYear = toFiniteNumber(apy?.compoundingsPerYear);
    const beefyPerformanceFee = toFiniteNumber(apy?.beefyPerformanceFee);
    const lpFee = toFiniteNumber(apy?.lpFee);

    const boostApr = toFiniteNumber(boosts?.[vault.id]?.apr);

    const dailyYieldUsd =
      tvlUsd !== undefined && totalApy !== undefined
        ? (tvlUsd * totalApy) / 365
        : undefined;

    return {
      ...vault,
      totalApy,
      vaultApr,
      tradingApr,
      vaultApy,
      compoundingsPerYear,
      beefyPerformanceFee,
      lpFee,
      boostApr,
      tvlUsd,
      dailyYieldUsd,
      priceUsd: price,
    };
  });
};

export const formatApyPercent = (value?: number, fractionDigits = 2) => {
  if (value === undefined || value === null || Number.isNaN(value)) {
    return undefined;
  }
  if (!Number.isFinite(value)) {
    return undefined;
  }
  return (value * 100).toFixed(fractionDigits);
};

export const formatCurrency = (
  value?: number,
  options: Intl.NumberFormatOptions = {},
) => {
  if (value === undefined || value === null || Number.isNaN(value)) {
    return undefined;
  }
  if (!Number.isFinite(value)) {
    return undefined;
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
    ...options,
  }).format(value);
};
