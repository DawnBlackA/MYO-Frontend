import { useMemo } from "react";

import {
  useBeefyApyBreakdownQuery,
  useBeefyBoostsQuery,
  useBeefyTokenPricesQuery,
  useBeefyTvlQuery,
  useBeefyVaultsQuery,
} from "./queries";
import { buildVaultMetrics, BeefyVaultMetricsList } from "./transformers";
import { BeefyApiError } from "./fetcher";

export const useBeefyVaultMetrics = (): {
  data: BeefyVaultMetricsList;
  isLoading: boolean;
  error?: BeefyApiError;
} => {
  const vaultsQuery = useBeefyVaultsQuery();
  const apyBreakdownQuery = useBeefyApyBreakdownQuery();
  const tokenPricesQuery = useBeefyTokenPricesQuery();
  const tvlQuery = useBeefyTvlQuery();
  const boostsQuery = useBeefyBoostsQuery();

  const data = useMemo(
    () =>
      buildVaultMetrics({
        vaults: vaultsQuery.data,
        apyBreakdown: apyBreakdownQuery.data,
        tokenPrices: tokenPricesQuery.data,
        tvlMap: tvlQuery.data,
        boosts: boostsQuery.data,
      }),
    [
      vaultsQuery.data,
      apyBreakdownQuery.data,
      tokenPricesQuery.data,
      tvlQuery.data,
      boostsQuery.data,
    ],
  );

  const isLoading =
    vaultsQuery.isLoading ||
    apyBreakdownQuery.isLoading ||
    tokenPricesQuery.isLoading ||
    tvlQuery.isLoading ||
    boostsQuery.isLoading;

  const error =
    vaultsQuery.error ||
    apyBreakdownQuery.error ||
    tokenPricesQuery.error ||
    tvlQuery.error ||
    boostsQuery.error;

  return {
    data,
    isLoading,
    error: error || undefined,
  };
};
