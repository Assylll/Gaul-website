"use client"

import React from "react"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { RainbowKitProvider, darkTheme } from "@rainbow-me/rainbowkit"
import { WagmiProvider } from "wagmi"
import { config } from "@/lib/wagmi-config"

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: false,
    },
  },
})

export function Providers({ children }: { children: React.ReactNode }) {
  React.useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        // Clear WalletConnect storage to prevent stale session errors
        localStorage.removeItem("wc@2:client:0.3//session")
        localStorage.removeItem("wc@2:core:0.3//messages")
        localStorage.removeItem("wc@2:core:0.3//subscription")
        localStorage.removeItem("wc@2:ethereum_provider:/chainId")
        localStorage.removeItem("wc@2:ethereum_provider:/rpc")
      } catch (error) {
        console.error("Failed to clear WalletConnect storage:", error)
      }
    }
  }, [])

  return (
    <WagmiProvider config={config} reconnectOnMount={false}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider
          theme={darkTheme({
            accentColor: "oklch(0.55 0.25 250)",
            accentColorForeground: "white",
            borderRadius: "medium",
          })}
          modalSize="compact"
          showRecentTransactions={true}
          initialChain={undefined}
          appInfo={{
            appName: "GAUL - Global Unified Language",
            learnMoreUrl: "https://gaul.app",
          }}
        >
          {children}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  )
}
