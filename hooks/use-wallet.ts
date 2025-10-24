"use client"

import { useAccount, useBalance, useDisconnect, useEnsName } from "wagmi"

export function useWallet() {
  const { address, isConnected, isConnecting, isDisconnected, chain } = useAccount()
  const { data: balance } = useBalance({ address })
  const { data: ensName } = useEnsName({ address })
  const { disconnect } = useDisconnect()

  return {
    address,
    isConnected,
    isConnecting,
    isDisconnected,
    balance,
    ensName,
    chain,
    disconnect,
  }
}
