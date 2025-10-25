import { http, createConfig } from "wagmi";
import { mainnet, polygon, arbitrum, optimism, base } from "wagmi/chains";
import { injected } from "wagmi/connectors";

// 不使用 WalletConnect 以避免 SSR 错误
// 如果需要 WalletConnect，请在环境变量中设置 NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID
// 并确保只在客户端组件中使用

export const config = createConfig({
  chains: [mainnet, polygon, arbitrum, optimism, base],
  connectors: [injected()],
  transports: {
    [mainnet.id]: http(),
    [polygon.id]: http(),
    [arbitrum.id]: http(),
    [optimism.id]: http(),
    [base.id]: http(),
  },
  ssr: true, // 启用 SSR 支持
});
