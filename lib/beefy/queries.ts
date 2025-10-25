import { useQuery, UseQueryOptions, UseQueryResult } from "@tanstack/react-query";

import {
  fetchBeefyApyBreakdown,
  fetchBeefyBoosts,
  fetchBeefyLpPrices,
  fetchBeefyPointsStructures,
  fetchBeefyTokenPrices,
  fetchBeefyTvl,
  fetchBeefyVaults,
} from "./api";
import { BeefyApiError } from "./fetcher";
import { beefyQueryKeys } from "./queryKeys";
import {
  BeefyApyBreakdownMap,
  BeefyBoostAprMap,
  BeefyPointsStructureMap,
  BeefyPriceMap,
  BeefyTvlMap,
  BeefyVaultList,
} from "./types";

type QueryHookOptions<TData> = Omit<
  UseQueryOptions<TData, BeefyApiError>,
  "queryKey" | "queryFn"
>;

const DEFAULT_STALE_TIME = 60 * 1000; // 1 minute

export const useBeefyVaultsQuery = (
  options?: QueryHookOptions<BeefyVaultList>,
): UseQueryResult<BeefyVaultList, BeefyApiError> =>
  useQuery<BeefyVaultList, BeefyApiError>({
    queryKey: beefyQueryKeys.vaults(),
    queryFn: fetchBeefyVaults,
    staleTime: DEFAULT_STALE_TIME,
    ...options,
  });

export const useBeefyApyBreakdownQuery = (
  options?: QueryHookOptions<BeefyApyBreakdownMap>,
): UseQueryResult<BeefyApyBreakdownMap, BeefyApiError> =>
  useQuery<BeefyApyBreakdownMap, BeefyApiError>({
    queryKey: beefyQueryKeys.apyBreakdown(),
    queryFn: fetchBeefyApyBreakdown,
    staleTime: DEFAULT_STALE_TIME,
    ...options,
  });

export const useBeefyTokenPricesQuery = (
  options?: QueryHookOptions<BeefyPriceMap>,
): UseQueryResult<BeefyPriceMap, BeefyApiError> =>
  useQuery<BeefyPriceMap, BeefyApiError>({
    queryKey: beefyQueryKeys.tokenPrices(),
    queryFn: fetchBeefyTokenPrices,
    staleTime: DEFAULT_STALE_TIME,
    ...options,
  });

export const useBeefyLpPricesQuery = (
  options?: QueryHookOptions<BeefyPriceMap>,
): UseQueryResult<BeefyPriceMap, BeefyApiError> =>
  useQuery<BeefyPriceMap, BeefyApiError>({
    queryKey: beefyQueryKeys.lpPrices(),
    queryFn: fetchBeefyLpPrices,
    staleTime: DEFAULT_STALE_TIME,
    ...options,
  });

export const useBeefyBoostsQuery = (
  options?: QueryHookOptions<BeefyBoostAprMap>,
): UseQueryResult<BeefyBoostAprMap, BeefyApiError> =>
  useQuery<BeefyBoostAprMap, BeefyApiError>({
    queryKey: beefyQueryKeys.boosts(),
    queryFn: fetchBeefyBoosts,
    staleTime: DEFAULT_STALE_TIME,
    ...options,
  });

export const useBeefyPointsStructuresQuery = (
  options?: QueryHookOptions<BeefyPointsStructureMap>,
): UseQueryResult<BeefyPointsStructureMap, BeefyApiError> =>
  useQuery<BeefyPointsStructureMap, BeefyApiError>({
    queryKey: beefyQueryKeys.pointsStructures(),
    queryFn: fetchBeefyPointsStructures,
    staleTime: DEFAULT_STALE_TIME,
    ...options,
  });

export const useBeefyTvlQuery = (
  options?: QueryHookOptions<BeefyTvlMap>,
): UseQueryResult<BeefyTvlMap, BeefyApiError> =>
  useQuery<BeefyTvlMap, BeefyApiError>({
    queryKey: beefyQueryKeys.tvl(),
    queryFn: fetchBeefyTvl,
    staleTime: DEFAULT_STALE_TIME,
    ...options,
  });
