"use client";

import { useMemo } from "react";
import {
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Divider,
  Spinner,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
  Tabs,
  Tab,
} from "@heroui/react";
import { useParams } from "next/navigation";

import { title } from "@/components/primitives";
import Kpistage6 from "@/components/kpistage-6";
import Graph from "@/components/graph";
// import Graph from "@/components/graph-old";
import Circles1 from "@/components/circles-1";
import { DepositWithdrawCard } from "@/components/depisit-withdraw";
import { useBeefyVaultMetrics } from "@/lib/beefy/hooks";
import {
  formatApyPercent,
  formatCurrency,
} from "@/lib/beefy/transformers";
import {
  deriveSafetyRating,
  getChainLabel,
  getProtocolLabel,
} from "@/lib/beefy/formatters";

type AssetRow = {
  key: string;
  asset: string;
  amount: string;
  value: string;
};

const columns = [
  { key: "asset", label: "ASSET" },
  { key: "amount", label: "TOKEN AMOUNT" },
  { key: "value", label: "VALUE" },
];

export default function Page() {
  const params = useParams<{ defi: string }>();
  const vaultIdParam =
    params && Array.isArray(params.defi) ? params.defi[0] : params?.defi ?? "";
  const vaultId = vaultIdParam ? decodeURIComponent(vaultIdParam) : "";

  const {
    data: vaults,
    isLoading,
    error,
  } = useBeefyVaultMetrics();

  const normalizedVaultId = vaultId.toLowerCase();
  const vault = useMemo(
    () =>
      vaults.find((item) => item.id.toLowerCase() === normalizedVaultId),
    [vaults, normalizedVaultId],
  );

  const chainLabel = vault ? getChainLabel(vault.chain) : "--";
  const platformLabel = vault ? getProtocolLabel(vault.platformId) : "--";
  const safety = deriveSafetyRating(
    (vault?.risks as string[] | undefined) ?? undefined,
  );

  const summary = useMemo(() => {
    if (!vault) {
      return {
        apy: "0%",
        tvl: "$0.00",
        daily: "$0.00",
        monthly: "$0.00",
      };
    }

    const apyText = formatApyPercent(vault.totalApy ?? undefined);
    const dailyYield = vault.dailyYieldUsd ?? 0;
    const monthlyYield = dailyYield * 30;

    return {
      apy: apyText ? `${apyText}%` : "0%",
      tvl: formatCurrency(vault.tvlUsd ?? undefined) ?? "$0.00",
      daily: formatCurrency(dailyYield) ?? "$0.00",
      monthly: formatCurrency(monthlyYield) ?? "$0.00",
    };
  }, [vault]);

  const assetRows: AssetRow[] = useMemo(() => {
    if (!vault) return [];

    const assets = Array.isArray(vault.assets) && vault.assets.length > 0
      ? vault.assets
      : [vault.token].filter(Boolean);

    return assets.map((asset, index) => ({
      key: `${asset}-${index}`,
      asset,
      amount: "--",
      value: "--",
    }));
  }, [vault]);

  const detailItems = useMemo(() => {
    if (!vault) return [];

    return [
      { label: "Vault ID", value: vault.id },
      { label: "Chain", value: chainLabel },
      { label: "Platform", value: platformLabel },
      { label: "Status", value: vault.status.toUpperCase() },
      { label: "Type", value: vault.type.toUpperCase() },
      { label: "Strategy", value: vault.strategyTypeId ?? "--" },
      {
        label: "Deposit Token",
        value: vault.token,
      },
      {
        label: "Earn Token",
        value: vault.earnedToken,
      },
      {
        label: "Contract",
        value: vault.earnContractAddress,
      },
    ];
  }, [vault, chainLabel, platformLabel]);

  if (error) {
    return (
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold">Vault Details</h1>
        <span className="text-sm text-danger">
          无法加载该 Vault 数据：{error.message}
        </span>
      </div>
    );
  }

  if (isLoading && !vault) {
    return (
      <div className="flex h-full w-full items-center justify-center p-6">
        <Spinner color="primary" label="正在加载 Vault 数据..." />
      </div>
    );
  }

  const hasVaultsLoaded = (vaults?.length ?? 0) > 0;

  if (!vault && !isLoading && hasVaultsLoaded) {
    return (
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold">Vault Not Found</h1>
        <span className="text-sm text-default-500">
          未找到 ID 为 {vaultId || vaultIdParam} 的 Vault，请返回列表重试。
        </span>
      </div>
    );
  }

  // Type guard: ensure vault is loaded before rendering
  if (!vault) {
    return (
      <div className="flex h-full w-full items-center justify-center p-6">
        <Spinner color="primary" label="正在加载 Vault 数据..." />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <h1 className={title()}>{vault.name}</h1>
          <div className="flex items-center gap-4">
            <span>CHAIN: {chainLabel}</span>
            <span>PLATFORM: {platformLabel}</span>
            <Button radius="sm" variant="flat">
              Add to Watchlist
            </Button>
            <Button radius="sm" color="primary">
              View on Explorer
            </Button>
          </div>
        </div>
        <div className="flex flex-wrap gap-6 text-sm text-default-400">
          <span>APY: {summary.apy}</span>
          <span>TVL: {summary.tvl}</span>
          <span>Daily Yield: {summary.daily}</span>
          <span>Monthly Yield: {summary.monthly}</span>
        </div>
      </div>

      <Kpistage6 />

      <div className="flex flex-col gap-4 w-full lg:flex-row lg:justify-between">
        <div className="flex flex-col gap-4 w-full lg:w-3/5">
          <Graph vaultId={vault.id} priceOracleId={vault.oracleId} />
          {/* <Graph /> */}
          <Card>
            <CardHeader>
              <div className="flex w-full items-center justify-between">
                <h2 className="text-xl lg:text-2xl">LP Breakdown</h2>
                <Tabs aria-label="Breakdown scope" size="sm">
                  <Tab key="assets" title="Assets" />
                  <Tab key="rewards" title="Rewards" />
                </Tabs>
              </div>
            </CardHeader>
            <Divider />
            <CardBody>
              <div className="flex w-full flex-col gap-4 lg:flex-row">
                <div className="w-full lg:w-2/5">
                  <Circles1 />
                </div>
                <Table removeWrapper aria-label="Vault asset breakdown">
                  <TableHeader columns={columns}>
                    {(column) => (
                      <TableColumn key={column.key}>{column.label}</TableColumn>
                    )}
                  </TableHeader>
                  <TableBody
                    emptyContent={"No asset data available"}
                    items={assetRows}
                  >
                    {(item) => (
                      <TableRow key={item.key}>
                        {(columnKey) => (
                          <TableCell>{item[columnKey as keyof AssetRow]}</TableCell>
                        )}
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <h2 className={title()}>Safety Score</h2>
            </CardHeader>
            <CardBody>
              <div className="flex flex-col gap-2 text-sm text-default-500">
                <span>评级：{safety}</span>
                <span>
                  风险因素：
                  {Array.isArray(vault.risks) && vault.risks.length > 0
                    ? vault.risks.join(" / ")
                    : "暂无"}
                </span>
              </div>
            </CardBody>
            <CardFooter>
              <Button radius="sm" variant="flat">
                查看风险说明
              </Button>
              <Button radius="sm" color="primary">
                风险自测
              </Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <h2 className={title()}>Strategy</h2>
            </CardHeader>
            <CardBody>
              <p className="text-sm text-default-500">
                当前策略类型：{vault.strategyTypeId ?? "未提供"}。您可以在 Beefy
                官方文档中了解该策略的收益来源、复投频率等更多细节。
              </p>
            </CardBody>
            <CardFooter>
              <Button radius="sm" variant="flat">
                查看策略文档
              </Button>
              <Button radius="sm" color="primary">
                打开治理讨论
              </Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <h2 className={title()}>Details</h2>
            </CardHeader>
            <CardBody className="flex flex-col gap-2 text-sm text-default-500">
              {detailItems.map((item) => (
                <DetailRow key={item.label} label={item.label} value={item.value} />
              ))}
            </CardBody>
            <CardFooter>
              <Button radius="sm" variant="flat">
                复制配置
              </Button>
              <Button radius="sm" color="primary">
                打开区块链浏览器
              </Button>
            </CardFooter>
          </Card>
        </div>
        <div className="flex w-full flex-col gap-4 lg:w-2/5">
          <DepositWithdrawCard />
        </div>
      </div>
    </div>
  );
}

const DetailRow = ({ label, value }: { label: string; value: string }) => (
  <div className="flex justify-between">
    <span>{label}</span>
    <span className="text-default-foreground font-medium">{value}</span>
  </div>
);
