import { beefyApiEndpoints } from "@/config/beefy";
import { fetchFromBeefy } from "./fetcher";
import { normalizeApyBreakdown } from "./utils";
import {
  BeefyApyBreakdownMap,
  BeefyBoostAprMap,
  BeefyPointsStructureMap,
  BeefyPriceMap,
  BeefyTvlMap,
  BeefyVaultList,
} from "./types";

export const fetchBeefyVaults = () =>
  fetchFromBeefy<BeefyVaultList>(beefyApiEndpoints.vaultsAll, {
    cacheBuster: "short",
  });

export const fetchBeefyApyBreakdown = async () => {
  const raw = await fetchFromBeefy<BeefyApyBreakdownMap>(
    beefyApiEndpoints.apyBreakdown,
    { cacheBuster: "short" },
  );
  return normalizeApyBreakdown(raw);
};

export const fetchBeefyTokenPrices = () =>
  fetchFromBeefy<BeefyPriceMap>(beefyApiEndpoints.prices, {
    cacheBuster: "short",
  });

export const fetchBeefyLpPrices = () =>
  fetchFromBeefy<BeefyPriceMap>(beefyApiEndpoints.lps, {
    cacheBuster: "short",
  });

export const fetchBeefyBoosts = () =>
  fetchFromBeefy<BeefyBoostAprMap>(beefyApiEndpoints.boosts, {
    cacheBuster: "short",
  });

export const fetchBeefyPointsStructures = () =>
  fetchFromBeefy<BeefyPointsStructureMap>(
    beefyApiEndpoints.pointsStructures,
    { cacheBuster: "short" },
  );

export const fetchBeefyTvl = () =>
  fetchFromBeefy<BeefyTvlMap>(beefyApiEndpoints.tvl, {
    cacheBuster: "short",
  });
