import { getDefaultConfig } from "@rainbow-me/rainbowkit"
import { mainnet, sepolia, base, baseSepolia } from "wagmi/chains"
import { cookieStorage, createStorage } from "wagmi"

export const config = getDefaultConfig({
  appName: "GAUL - Global Unified Language",
  projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || "YOUR_PROJECT_ID",
  chains: [mainnet, sepolia, base, baseSepolia],
  ssr: true,
  storage: createStorage({
    storage: cookieStorage,
  }),
})
