import type { BeefySafetyRating } from "./types";

export const toTitleCase = (value: string) =>
  value
    .replace(/-/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());

export const getProtocolLabel = (platformId?: string) => {
  if (!platformId) {
    return "Beefy";
  }

  return toTitleCase(platformId);
};

export const getChainLabel = (chain: string) => toTitleCase(chain);

export const getChainLogoUrl = (chain: string) =>
  `https://app.beefy.finance/icons/chain/${chain.toLowerCase()}.svg`;

export const deriveSafetyRating = (risks?: string[]): BeefySafetyRating => {
  if (!risks || risks.length === 0) {
    return "Unknown";
  }

  if (risks.includes("IL_HIGH")) {
    return "Low";
  }
  if (risks.includes("IL_LOW")) {
    return "Medium";
  }
  if (risks.includes("IL_NONE")) {
    return "High";
  }

  return "Unknown";
};

export const safeLowerCase = (value?: string) => value?.toLowerCase() ?? "";
