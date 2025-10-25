import { useQuery, UseQueryOptions, UseQueryResult } from "@tanstack/react-query";

import {
  fetchBeefyAvgApys,
  fetchBeefyApyChart,
  fetchBeefyPriceChart,
  fetchBeefyTvlChart,
} from "./dataApi";
import type { BeefyApiError } from "./fetcher";
import type { BeefyDataAvgApys, BeefyDataBucket, BeefyDataChart } from "./dataApiTypes";

const baseKey = ["beefy-data"] as const;

const dataQueryKeys = {
  avgApys: () => [...baseKey, "avg-apys"] as const,
  apyChart: (vaultId: string, bucket: BeefyDataBucket) =>
    [...baseKey, "apys", vaultId, bucket] as const,
  tvlChart: (vaultId: string, bucket: BeefyDataBucket) =>
    [...baseKey, "tvls", vaultId, bucket] as const,
  priceChart: (oracleId: string, bucket: BeefyDataBucket) =>
    [...baseKey, "prices", oracleId, bucket] as const,
};

type QueryOptions<TData> = Omit<UseQueryOptions<TData, BeefyApiError>, "queryKey" | "queryFn">;

export const useBeefyAvgApysQuery = (
  options?: QueryOptions<BeefyDataAvgApys>,
): UseQueryResult<BeefyDataAvgApys, BeefyApiError> =>
  useQuery({
    queryKey: dataQueryKeys.avgApys(),
    queryFn: fetchBeefyAvgApys,
    staleTime: 5 * 60 * 1000,
    ...options,
  });

export const useBeefyApyChartQuery = (
  vaultId: string,
  bucket: BeefyDataBucket,
  options?: QueryOptions<BeefyDataChart>,
): UseQueryResult<BeefyDataChart, BeefyApiError> =>
  useQuery({
    queryKey: dataQueryKeys.apyChart(vaultId, bucket),
    queryFn: () => fetchBeefyApyChart(vaultId, bucket),
    staleTime: 60 * 1000,
    enabled: Boolean(vaultId),
    ...options,
  });

export const useBeefyTvlChartQuery = (
  vaultId: string,
  bucket: BeefyDataBucket,
  options?: QueryOptions<BeefyDataChart>,
): UseQueryResult<BeefyDataChart, BeefyApiError> =>
  useQuery({
    queryKey: dataQueryKeys.tvlChart(vaultId, bucket),
    queryFn: () => fetchBeefyTvlChart(vaultId, bucket),
    staleTime: 60 * 1000,
    enabled: Boolean(vaultId),
    ...options,
  });

export const useBeefyPriceChartQuery = (
  oracleId: string,
  bucket: BeefyDataBucket,
  options?: QueryOptions<BeefyDataChart>,
): UseQueryResult<BeefyDataChart, BeefyApiError> =>
  useQuery({
    queryKey: dataQueryKeys.priceChart(oracleId, bucket),
    queryFn: () => fetchBeefyPriceChart(oracleId, bucket),
    staleTime: 60 * 1000,
    enabled: Boolean(oracleId),
    ...options,
  });
