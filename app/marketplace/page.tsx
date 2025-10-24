"use client"

import { useState } from "react"
import { MarketplaceFilters } from "@/components/marketplace-filters"
import { WordNFTGrid } from "@/components/word-nft-grid"
import { MarketplaceStats } from "@/components/marketplace-stats"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function MarketplacePage() {
  const [activeTab, setActiveTab] = useState("all")

  return (
    <div className="relative">
      {/* Background gradient effect */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute right-1/4 top-0 h-[400px] w-[400px] rounded-full bg-accent/10 blur-3xl neural-glow" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">Word Marketplace</h1>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
            Buy, sell, and trade unique word NFTs from languages around the world
          </p>
        </div>

        {/* Stats */}
        <MarketplaceStats />

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-12">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3">
            <TabsTrigger value="all">All Words</TabsTrigger>
            <TabsTrigger value="trending">Trending</TabsTrigger>
            <TabsTrigger value="recent">Recent</TabsTrigger>
          </TabsList>

          <div className="mt-8 grid gap-8 lg:grid-cols-4">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <MarketplaceFilters />
            </div>

            {/* NFT Grid */}
            <div className="lg:col-span-3">
              <TabsContent value="all" className="mt-0">
                <WordNFTGrid filter="all" />
              </TabsContent>
              <TabsContent value="trending" className="mt-0">
                <WordNFTGrid filter="trending" />
              </TabsContent>
              <TabsContent value="recent" className="mt-0">
                <WordNFTGrid filter="recent" />
              </TabsContent>
            </div>
          </div>
        </Tabs>
      </div>
    </div>
  )
}
