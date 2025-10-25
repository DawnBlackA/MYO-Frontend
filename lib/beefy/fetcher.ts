import { getBeefyEndpointUrl } from "@/config/beefy";
import { CacheBusterSetting, getCacheBusterValue } from "./utils";

type QueryValue = string | number | boolean | null | undefined;

export type BeefyFetchOptions = Omit<RequestInit, "method" | "signal"> & {
  revalidate?: number;
  cacheBuster?: CacheBusterSetting;
  timeout?: number;
  params?: Record<string, QueryValue>;
  signal?: AbortSignal;
};

export class BeefyApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly url: string,
  ) {
    super(message);
    this.name = "BeefyApiError";
  }
}

export const fetchFromBeefy = async <TResponse>(
  path: string,
  options: BeefyFetchOptions = {},
): Promise<TResponse> => {
  const url = new URL(getBeefyEndpointUrl(path));

  const {
    revalidate,
    headers,
    cacheBuster,
    params,
    timeout,
    signal,
    cache,
    ...fetchOptions
  } = options;

  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value === undefined || value === null) {
        continue;
      }
      url.searchParams.set(key, String(value));
    }
  }

  if (cacheBuster) {
    url.searchParams.set("_", String(getCacheBusterValue(cacheBuster)));
  }

  let controller: AbortController | undefined;
  let timeoutId: ReturnType<typeof setTimeout> | undefined;

  if (timeout && !signal) {
    controller = new AbortController();
    timeoutId = setTimeout(() => controller?.abort(), timeout);
  }

  const finalSignal = signal ?? controller?.signal;

  const response = await fetch(url.toString(), {
    cache: cache ?? "no-store",
    headers: {
      Accept: "application/json",
      ...headers,
    },
    signal: finalSignal,
    ...fetchOptions,
    next:
      typeof revalidate === "number"
        ? { revalidate }
        : (fetchOptions.next as RequestInit["next"]),
  });

  if (timeoutId) {
    clearTimeout(timeoutId);
  }

  if (!response.ok) {
    throw new BeefyApiError(
      `Beefy API request failed with status ${response.status}`,
      response.status,
      url.toString(),
    );
  }

  return (await response.json()) as TResponse;
};
