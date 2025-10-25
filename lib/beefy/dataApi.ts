import { getBeefyDataApiUrl } from "@/config/beefy";
import { BeefyApiError } from "./fetcher";
import { CacheBusterSetting, getCacheBusterValue } from "./utils";
import { BeefyDataBucket, BeefyDataChart, BeefyDataAvgApys } from "./dataApiTypes";

type QueryRecord = Record<string, string | number | boolean | undefined | null>;

type DataApiOptions = {
  params?: QueryRecord;
  cacheBuster?: CacheBusterSetting;
  timeout?: number;
  signal?: AbortSignal;
};

const buildUrl = (path: string, params?: QueryRecord, cacheBuster?: CacheBusterSetting) => {
  const base = getBeefyDataApiUrl();
  const url = new URL(
    `${base.replace(/\/+$/, "")}/${path.startsWith("/") ? path.slice(1) : path}`,
  );

  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value === undefined || value === null) continue;
      url.searchParams.set(key, String(value));
    }
  }

  if (cacheBuster) {
    url.searchParams.set("_", String(getCacheBusterValue(cacheBuster)));
  }

  return url.toString();
};

const fetchFromDataApi = async <TResponse = unknown>(
  path: string,
  options: DataApiOptions = {},
): Promise<TResponse> => {
  const { params, cacheBuster = "short", timeout = 30000, signal } = options;
  const url = buildUrl(path, params, cacheBuster);

  const controller = !signal ? new AbortController() : undefined;
  const timeoutId = !signal ? setTimeout(() => controller?.abort(), timeout) : undefined;

  try {
    const response = await fetch(url, {
      signal: signal ?? controller?.signal,
      cache: "no-store",
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new BeefyApiError(
        `Beefy Data API request failed with status ${response.status}`,
        response.status,
        url,
      );
    }

    return (await response.json()) as TResponse;
  } finally {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
  }
};

export async function fetchBeefyAvgApys() {
  return fetchFromDataApi<BeefyDataAvgApys>("apys/avg", {
    cacheBuster: "medium",
  });
}

export async function fetchBeefyApyChart(vaultId: string, bucket: BeefyDataBucket) {
  return fetchFromDataApi<BeefyDataChart>("apys", {
    params: {
      vault: vaultId,
      bucket,
    },
  });
}

export async function fetchBeefyTvlChart(vaultId: string, bucket: BeefyDataBucket) {
  return fetchFromDataApi<BeefyDataChart>("tvls", {
    params: {
      vault: vaultId,
      bucket,
    },
  });
}

export async function fetchBeefyPriceChart(oracleId: string, bucket: BeefyDataBucket) {
  return fetchFromDataApi<BeefyDataChart>("prices", {
    params: {
      oracle: oracleId,
      bucket,
    },
  });
}
