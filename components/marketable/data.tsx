import type { BeefySafetyRating } from "@/lib/beefy/types";

export type SafetyRating = BeefySafetyRating;

export type PoolInfo = {
  name: string;
  protocol: string;
  chain: string;
  logo?: string;
};

export type Users = {
  id: string;
  pool: PoolInfo;
  wallet?: number | null;
  deposited?: number | null;
  currentAPY?: number | null;
  daily?: number | null;
  tvl?: number | null;
  safety?: SafetyRating;
};

export type ColumnsKey =
  | "pool"
  | "wallet"
  | "deposited"
  | "currentAPY"
  | "daily"
  | "tvl"
  | "safety";

export const INITIAL_VISIBLE_COLUMNS: ColumnsKey[] = [
  "pool",
  "wallet",
  "deposited",
  "currentAPY",
  "daily",
  "tvl",
  "safety",
];

export const columns = [
  { key: "pool", label: "POOL", uid: "pool" },
  { key: "wallet", label: "WALLET", uid: "wallet" },
  { key: "deposited", label: "DEPOSITED", uid: "deposited" },
  { key: "currentAPY", label: "CURRENT APY", uid: "currentAPY" },
  { key: "daily", label: "DAILY", uid: "daily" },
  { key: "tvl", label: "TVL", uid: "tvl" },
  { key: "safety", label: "SAFETY", uid: "safety" },
];

// Mock data for pools
const poolNames = [
  "USDC-USDT LP",
  "ETH-USDC LP",
  "WBTC-ETH LP",
  "DAI-USDC LP",
  "MATIC-ETH LP",
  "AAVE Lending",
  "Compound USDC",
  "Curve 3pool",
  "Uniswap V3",
  "Balancer Stable",
];

const protocols = [
  "Uniswap",
  "Aave",
  "Compound",
  "Curve",
  "Balancer",
  "SushiSwap",
  "PancakeSwap",
  "QuickSwap",
];

const chains = [
  "Ethereum",
  "Polygon",
  "Arbitrum",
  "Optimism",
  "BSC",
  "Avalanche",
];

const safetyRatings: SafetyRating[] = ["High", "Medium", "Low", "Unknown"];

// Seeded random number generator for consistent SSR/client rendering
function seededRandom(seed: number) {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
}

const generateMockUserData = (count: number): Users[] => {
  const mockData: Users[] = [];

  for (let i = 0; i < count; i++) {
    // Use index as seed for consistent random values
    const seed = i * 7; // Multiply by prime number for better distribution

    const selectedPoolName =
      poolNames[Math.floor(seededRandom(seed) * poolNames.length)];
    const selectedProtocol =
      protocols[Math.floor(seededRandom(seed + 1) * protocols.length)];
    const selectedChain =
      chains[Math.floor(seededRandom(seed + 2) * chains.length)];
    const selectedSafety =
      safetyRatings[Math.floor(seededRandom(seed + 3) * safetyRatings.length)];

    // Generate realistic DeFi values with seeded random
    const depositedAmount = seededRandom(seed + 4) * 100000 + 1000; // $1k - $100k
    const apyValue = seededRandom(seed + 5) * 50 + 0.5; // 0.5% - 50%
    const tvlAmount = seededRandom(seed + 6) * 10000000 + 100000; // $100k - $10M
    const dailyEarnings = (depositedAmount * apyValue) / 100 / 365;
    const holdersCount = Math.floor(seededRandom(seed + 7) * 10000) + 100; // 100 - 10,000 holders

    const user: Users = {
      id: `${i}`,
      pool: {
        name: selectedPoolName,
        protocol: selectedProtocol,
        chain: selectedChain,
        logo: `https://via.placeholder.com/40?text=${selectedProtocol.substring(0, 2)}`,
      },
      wallet: holdersCount,
      deposited: Math.round(depositedAmount * 100) / 100,
      currentAPY: Math.round(apyValue * 100) / 100 / 100,
      daily: Math.round(dailyEarnings * 100) / 100,
      tvl: Math.round(tvlAmount * 100) / 100,
      safety: selectedSafety,
    };

    mockData.push(user);
  }

  return mockData;
};

export const users: Users[] = generateMockUserData(100);
