const DEFAULT_BEEFY_API_URL = "https://api.beefy.finance";
const DEFAULT_BEEFY_DATA_API_URL = "https://data.beefy.finance/api/v2";

const resolveEnvUrl = (...keys: string[]) => {
  for (const key of keys) {
    const value = process.env[key];
    if (value && value.trim().length > 0) {
      return value;
    }
  }
  return undefined;
};

const sanitizeUrl = (url: string) => url.replace(/\/+$/, "");

export const getBeefyApiUrl = () => {
  const envUrl = resolveEnvUrl(
    "NEXT_PUBLIC_BEEFY_API_URL",
    "NEXT_PUBLIC_API_URL",
    "VITE_API_URL",
  );
  return envUrl && envUrl.trim().length > 0
    ? sanitizeUrl(envUrl)
    : DEFAULT_BEEFY_API_URL;
};

export const getBeefyDataApiUrl = () => {
  const envUrl = resolveEnvUrl(
    "NEXT_PUBLIC_BEEFY_DATA_API_URL",
    "NEXT_PUBLIC_DATA_API_URL",
    "VITE_DATA_URL",
  );
  const base = envUrl && envUrl.trim().length > 0
    ? sanitizeUrl(envUrl)
    : DEFAULT_BEEFY_DATA_API_URL;
  return base;
};

export const beefyApiEndpoints = {
  apyBreakdown: "/apy/breakdown",
  vaultsAll: "/vaults/all",
  prices: "/prices",
  lps: "/lps",
  boosts: "/boosts",
  pointsStructures: "/points-structures",
  tvl: "/tvl",
};

export const getBeefyEndpointUrl = (path: string) => {
  const baseUrl = getBeefyApiUrl();
  return `${baseUrl}${path.startsWith("/") ? path : `/${path}`}`;
};
