type CacheBusterSetting = "short" | "medium" | "long";

const NUMERIC_STRING_REGEX = /^-?\d+(\.\d+)?(e[+-]?\d+)?$/i;

export const getCacheBusterValue = (type: CacheBusterSetting) => {
  const now = Date.now();
  switch (type) {
    case "short":
      return Math.trunc(now / (60 * 1000));
    case "medium":
      return Math.trunc(now / (5 * 60 * 1000));
    case "long":
      return Math.trunc(now / (60 * 60 * 1000));
    default:
      return now;
  }
};

type MapValueCallback = (
  value: unknown,
  key: string | number,
  parent: unknown,
) => unknown;

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const isArray = Array.isArray;

export const mapValuesDeep = (
  input: unknown,
  iteratee: MapValueCallback,
): unknown => {
  if (!isObject(input)) {
    return input;
  }

  if (isArray(input)) {
    return input.map(item => mapValuesDeep(item, iteratee));
  }

  const result: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(input)) {
    if (isObject(value) || isArray(value)) {
      result[key] = mapValuesDeep(value, iteratee);
    } else {
      result[key] = iteratee(value, key, input);
    }
  }

  return result;
};

const normalizeApyValue = (
  value: unknown,
  key: string | number,
): unknown => {
  if (typeof value === "string") {
    if (value === "Infinity") {
      return Number.POSITIVE_INFINITY;
    }

    if (value === "-Infinity") {
      return Number.NEGATIVE_INFINITY;
    }

    if (value === "NaN") {
      return undefined;
    }

    if (typeof key === "string" && NUMERIC_STRING_REGEX.test(value)) {
      const parsed = Number(value);
      if (Number.isFinite(parsed)) {
        return parsed;
      }
      return undefined;
    }
  }

  return value;
};

export const normalizeApyBreakdown = <T extends Record<string, unknown>>(data: T): T => {
  return mapValuesDeep(data, normalizeApyValue) as T;
};

export type { CacheBusterSetting };
