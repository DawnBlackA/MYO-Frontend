"use client";

import { Spinner } from "@heroui/react";

import { useBeefyVaultMetrics } from "@/lib/beefy/hooks";
const ZERO_SUMMARY = {
  deposited: "$0.00",
  monthlyYield: "$0.00",
  dailyYield: "$0.00",
  apy: "0%",
  tvl: "$0.00",
  vaults: "0",
};

export const PortfolioSummary = () => {
  const {
    data: vaults,
    isLoading,
    error,
  } = useBeefyVaultMetrics();

  if (error) {
    return (
      <div className="flex w-full flex-col gap-1">
        <span className="text-sm text-danger">
          无法获取总览数据：{error.message}
        </span>
      </div>
    );
  }

  if (isLoading && (!vaults || vaults.length === 0)) {
    return (
      <div className="flex w-full items-center justify-start">
        <Spinner color="primary" label="正在加载组合数据..." size="sm" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <div className="flex gap-8">
          <SummaryItem label="Deposited" value={ZERO_SUMMARY.deposited} />
          <SummaryItem label="Monthly yield" value={ZERO_SUMMARY.monthlyYield} />
          <SummaryItem label="Daily yield" value={ZERO_SUMMARY.dailyYield} />
          <SummaryItem label="APY" value={ZERO_SUMMARY.apy} />
        </div>
        <div className="flex gap-8">
          <SummaryItem label="TVL" value={ZERO_SUMMARY.tvl} />
          <SummaryItem label="Vaults" value={ZERO_SUMMARY.vaults} />
        </div>
      </div>
    </div>
  );
};

const SummaryItem = ({ label, value }: { label: string; value: string }) => (
  <div className="flex flex-col gap-1">
    <span className="text-sm text-default-400">{label}</span>
    <span className="text-xl font-semibold">{value}</span>
  </div>
);
