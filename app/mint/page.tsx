"use client"

import { WalletGuard } from "@/components/wallet-guard"
import { MintWordForm } from "@/components/mint-word-form"
import { RecentMints } from "@/components/recent-mints"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Sparkles, Globe, BookOpen, Coins } from "lucide-react"

export default function MintPage() {
  return (
    <WalletGuard message="Connect your wallet to start minting words as NFTs">
      <div className="relative">
        {/* Background gradient effect */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/4 top-0 h-[400px] w-[400px] rounded-full bg-primary/10 blur-3xl neural-glow" />
        </div>

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">Mint Your Word</h1>
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
              Create unique word NFTs from any language. Own the meaning, earn royalties, and contribute to the global
              linguistic network.
            </p>
          </div>

          {/* Info Cards */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-12">
            <Card className="border-primary/20">
              <CardHeader className="pb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 mb-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-base">Unique NFTs</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm">
                  Each word is a one-of-a-kind token on the blockchain
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-primary/20">
              <CardHeader className="pb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 mb-2">
                  <Globe className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-base">Any Language</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm">Mint words from 7,000+ languages worldwide</CardDescription>
              </CardContent>
            </Card>

            <Card className="border-primary/20">
              <CardHeader className="pb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 mb-2">
                  <BookOpen className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-base">Rich Metadata</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm">
                  Etymology, cultural context, and semantic connections
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-primary/20">
              <CardHeader className="pb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 mb-2">
                  <Coins className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-base">Earn Royalties</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm">Get paid when your words are used in AI models</CardDescription>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Mint Form */}
            <div className="lg:col-span-2">
              <MintWordForm />
            </div>

            {/* Recent Mints Sidebar */}
            <div className="lg:col-span-1">
              <RecentMints />
            </div>
          </div>
        </div>
      </div>
    </WalletGuard>
  )
}
