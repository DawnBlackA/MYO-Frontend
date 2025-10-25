"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Button,
  Card,
  Chip,
  Spacer,
  Spinner,
  Tab,
  Tabs,
  cn,
} from "@heroui/react";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  useBeefyApyChartQuery,
  useBeefyPriceChartQuery,
  useBeefyTvlChartQuery,
} from "@/lib/beefy/dataQueries";
import type { BeefyDataBucket, BeefyDataChart } from "@/lib/beefy/dataApiTypes";

type GraphProps = {
  vaultId: string;
  priceOracleId?: string;
};

type ChartBucketOption = {
  key: BeefyDataBucket;
  label: string;
};

type MetricKind = "apy" | "tvl" | "price";

type MetricDefinition = {
  key: MetricKind;
  title: string;
  suffix: string;
  type: "percentage" | "currency";
  chart: BeefyDataChart | undefined;
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
};

const BUCKET_OPTIONS: ChartBucketOption[] = [
  { key: "1h_1w", label: "7D" },
  { key: "1d_1M", label: "30D" },
  { key: "1d_1Y", label: "1Y" },
  { key: "1d_all", label: "All" },
];

const formatPercent = (value: number) => {
  if (Number.isNaN(value) || !Number.isFinite(value)) {
    return "0%";
  }
  return `${(value * 100).toFixed(2)}%`;
};

const formatPrimaryValue = (value: number | undefined, type: "percentage" | "currency") => {
  if (value === undefined || Number.isNaN(value)) {
    return "--";
  }

  if (type === "percentage") {
    return `${(value * 100).toFixed(2)}%`;
  }

  if (value >= 1_000_000_000) {
    return `$${(value / 1_000_000_000).toFixed(2)}B`;
  }
  if (value >= 1_000_000) {
    return `$${(value / 1_000_000).toFixed(2)}M`;
  }
  if (value >= 1_000) {
    return `$${(value / 1_000).toFixed(2)}k`;
  }

  return `$${value.toFixed(2)}`;
};

const computeChange = (chart: BeefyDataChart | undefined, type: "percentage" | "currency") => {
  if (!chart || chart.length < 2) {
    return { changeLabel: "0%", changeType: "neutral" as const };
  }

  const first = chart[0].v;
  const last = chart[chart.length - 1].v;

  if (!Number.isFinite(first) || !Number.isFinite(last) || first === 0) {
    return { changeLabel: "0%", changeType: "neutral" as const };
  }

  const change = (last - first) / Math.abs(first);
  const changePercent = change * 100;
  const changeLabel = `${changePercent >= 0 ? "+" : ""}${changePercent.toFixed(2)}%`;

  const changeType =
    changePercent > 1e-6 ? "positive"
    : changePercent < -1e-6 ? "negative"
    : "neutral";

  return { changeLabel, changeType };
};

const getColorByChange = (changeType: "positive" | "negative" | "neutral") => {
  switch (changeType) {
    case "positive":
      return "success";
    case "negative":
      return "danger";
    default:
      return "default";
  }
};

const formatTickDate = (timestamp: number) =>
  new Date(timestamp * 1000).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });

export default function Graph({ vaultId, priceOracleId }: GraphProps) {
  const [bucket, setBucket] = useState<BeefyDataBucket>("1d_1M");
  const apyChartQuery = useBeefyApyChartQuery(vaultId, bucket);
  const tvlChartQuery = useBeefyTvlChartQuery(vaultId, bucket);
  const priceChartQuery = useBeefyPriceChartQuery(priceOracleId ?? "", bucket, {
    enabled: Boolean(priceOracleId),
  });

  const metrics = useMemo<MetricDefinition[]>(() => {
    console.log("Test", apyChartQuery.data);
    const baseMetrics: MetricDefinition[] = [
      {
        key: "apy",
        title: "APY",
        suffix: "%",
        type: "percentage",
        chart: apyChartQuery.data,
        isLoading: apyChartQuery.isLoading,
        isError: !!apyChartQuery.error,
        refetch: () => apyChartQuery.refetch(),
      },
      {
        key: "tvl",
        title: "TVL",
        suffix: "$",
        type: "currency",
        chart: tvlChartQuery.data,
        isLoading: tvlChartQuery.isLoading,
        isError: !!tvlChartQuery.error,
        refetch: () => tvlChartQuery.refetch(),
      },
    ];

    if (priceOracleId) {
      baseMetrics.push({
        key: "price",
        title: "Price",
        suffix: "$",
        type: "currency",
        chart: priceChartQuery.data,
        isLoading: priceChartQuery.isLoading,
        isError: !!priceChartQuery.error,
        refetch: () => priceChartQuery.refetch(),
      });
    }

    return baseMetrics;
  }, [apyChartQuery, tvlChartQuery, priceChartQuery, priceOracleId]);

  const [activeMetric, setActiveMetric] = useState<MetricKind>("apy");

  useEffect(() => {
    if (!metrics.find(metric => metric.key === activeMetric)) {
      setActiveMetric(metrics[0]?.key ?? "apy");
    }
  }, [metrics, activeMetric]);

  const currentMetric = metrics.find(metric => metric.key === activeMetric) ?? metrics[0];

  const chartData = useMemo(() => {
    if (!currentMetric?.chart) return [];
    return currentMetric.chart.map(point => ({
      timestamp: point.t,
      value: point.v,
      label: formatTickDate(point.t),
    }));
  }, [currentMetric]);

  const currentValue =
    currentMetric?.chart && currentMetric.chart.length
      ? currentMetric.chart[currentMetric.chart.length - 1].v
      : undefined;

  const { changeLabel, changeType } = computeChange(currentMetric?.chart, currentMetric?.type ?? "currency");

  return (
    <Card as="dl" className="border border-transparent dark:border-default-100">
      <section className="flex flex-col flex-nowrap">
        <div className="flex flex-col justify-between gap-y-2 p-6">
          <div className="flex flex-col gap-y-2">
            <div className="flex flex-col gap-y-0">
              <dt className="text-medium font-medium text-foreground">Analytics</dt>
            </div>
            <Spacer y={2} />
            <Tabs
              size="sm"
              selectedKey={bucket}
              onSelectionChange={key => setBucket(key as BeefyDataBucket)}
            >
              {BUCKET_OPTIONS.map(option => (
                <Tab key={option.key} title={option.label} />
              ))}
            </Tabs>
          </div>
        </div>

        <div className="grid gap-4 px-6 lg:grid-cols-3">
          {metrics.map(metric => {
            const latestValue =
              metric.chart && metric.chart.length
                ? metric.chart[metric.chart.length - 1].v
                : undefined;
            const { changeLabel: metricChangeLabel, changeType: metricChangeType } = computeChange(
              metric.chart,
              metric.type,
            );
            const isActive = metric.key === currentMetric?.key;

            return (
              <button
                key={metric.key}
                onClick={() => setActiveMetric(metric.key)}
                className={cn(
                  "rounded-xl border p-4 text-left transition-colors",
                  isActive
                    ? "border-primary bg-primary/10"
                    : "border-default-100 hover:border-primary/70",
                )}
              >
                <p className="text-small text-default-500">{metric.title}</p>
                <p className="text-3xl font-semibold text-foreground">
                  {formatPrimaryValue(latestValue, metric.type)} {metric.suffix}
                </p>
                <Chip
                  size="sm"
                  variant="flat"
                  color={getColorByChange(metricChangeType as "positive" | "negative" | "neutral")}
                  className="mt-2"
                >
                  {metricChangeLabel}
                </Chip>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-6 px-6 py-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-col">
              <h2 className="text-3xl font-semibold text-foreground">
                {currentMetric?.title ?? "Metric"}
              </h2>
              <p className="text-sm text-default-500">
                最新值 {formatPrimaryValue(currentValue, currentMetric?.type ?? "currency")}{" "}
                {currentMetric?.suffix}，变化 {changeLabel}
              </p>
            </div>
            <Button
              size="sm"
              variant="light"
              isLoading={metrics.some(metric => metric.isLoading)}
              onPress={() => metrics.forEach(metric => metric.refetch())}
            >
              Refresh
            </Button>
          </div>

          <div className="h-[260px] w-full">
            {currentMetric?.isError ? (
              <div className="flex h-full items-center justify-center text-sm text-danger">
                无法加载图表数据
              </div>
            ) : currentMetric?.isLoading && chartData.length === 0 ? (
              <div className="flex h-full items-center justify-center">
                <Spinner color="primary" label="加载图表数据..." />
              </div>
            ) : chartData.length === 0 ? (
              <div className="flex h-full items-center justify-center text-sm text-default-500">
                暂无图表数据
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="chartColor" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="10%"
                        stopColor="hsl(var(--heroui-primary))"
                        stopOpacity={0.35}
                      />
                      <stop
                        offset="95%"
                        stopColor="hsl(var(--heroui-primary))"
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="label"
                    tickLine={false}
                    axisLine={false}
                    stroke="hsl(var(--heroui-default-400))"
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={value =>
                      currentMetric?.type === "percentage"
                        ? formatPercent(value as number)
                        : formatPrimaryValue(value as number, "currency")
                    }
                    stroke="hsl(var(--heroui-default-400))"
                  />
                  <Tooltip
                    cursor={{ stroke: "hsl(var(--heroui-primary))", strokeWidth: 1 }}
                    formatter={(value: number) =>
                      currentMetric?.type === "percentage"
                        ? formatPercent(value)
                        : formatPrimaryValue(value, "currency")
                    }
                    contentStyle={{
                      backgroundColor: "hsl(var(--heroui-background))",
                      borderRadius: "12px",
                      border: "none",
                      padding: "12px",
                      boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                    }}
                    labelFormatter={(label, payload) =>
                      payload && payload[0]
                        ? new Date(payload[0].payload.timestamp * 1000).toLocaleString()
                        : label
                    }
                  />
                  <Area
                    dataKey="value"
                    type="monotone"
                    stroke="hsl(var(--heroui-primary))"
                    fill="url(#chartColor)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </section>
    </Card>
  );
}
