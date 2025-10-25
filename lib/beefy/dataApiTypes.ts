export type BeefyDataStat = "prices" | "apys" | "tvls" | "clm";

export type BeefyDataBucket =
  | "1h_1d"
  | "1h_1w"
  | "1h_1M"
  | "1d_1M"
  | "1d_1Y"
  | "1d_all";

export type BeefyDataPoint = {
  t: number;
  v: number;
};

export type BeefyDataChart = BeefyDataPoint[];

export type BeefyDataAvgApy = {
  vault_id: string;
  avg_7d: number;
  avg_30d: number;
  avg_90d: number;
};

export type BeefyDataAvgApys = BeefyDataAvgApy[];
