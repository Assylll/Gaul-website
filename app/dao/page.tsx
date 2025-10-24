"use client"

import { WalletGuard } from "@/components/wallet-guard"
import { DAOStats } from "@/components/dao-stats"
import { ProposalsList } from "@/components/proposals-list"
import { CreateProposalButton } from "@/components/create-proposal-button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Vote, Users, Coins, TrendingUp } from "lucide-react"

export default function DAOPage() {
  return (
    <WalletGuard message="Connect your wallet to participate in DAO governance">
      <div className="relative">
        {/* Background gradient effect */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/3 top-0 h-[400px] w-[400px] rounded-full bg-primary/10 blur-3xl neural-glow" />
        </div>

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-12">
            <div>
              <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">DAO Governance</h1>
              <p className="mt-4 max-w-2xl text-pretty text-muted-foreground">
                Shape the future of GAUL through community-driven proposals and voting
              </p>
            </div>
            <CreateProposalButton />
          </div>

          {/* Stats */}
          <DAOStats />

          {/* Info Cards */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mt-8 mb-12">
            <Card className="border-primary/20">
              <CardHeader className="pb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 mb-2">
                  <Vote className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-base">Voting Power</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm">
                  Based on GAUL Coin holdings and word NFT ownership
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-primary/20">
              <CardHeader className="pb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 mb-2">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-base">Community Driven</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm">Every member has a voice in language evolution</CardDescription>
              </CardContent>
            </Card>

            <Card className="border-primary/20">
              <CardHeader className="pb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 mb-2">
                  <Coins className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-base">Earn Rewards</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm">Get GAUL Coin for active participation and voting</CardDescription>
              </CardContent>
            </Card>

            <Card className="border-primary/20">
              <CardHeader className="pb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 mb-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-base">Transparent</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm">All proposals and votes recorded on-chain</CardDescription>
              </CardContent>
            </Card>
          </div>

          {/* Proposals Tabs */}
          <Tabs defaultValue="active" className="mt-8">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3">
              <TabsTrigger value="active">Active</TabsTrigger>
              <TabsTrigger value="passed">Passed</TabsTrigger>
              <TabsTrigger value="rejected">Rejected</TabsTrigger>
            </TabsList>

            <TabsContent value="active" className="mt-8">
              <ProposalsList status="active" />
            </TabsContent>
            <TabsContent value="passed" className="mt-8">
              <ProposalsList status="passed" />
            </TabsContent>
            <TabsContent value="rejected" className="mt-8">
              <ProposalsList status="rejected" />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </WalletGuard>
  )
}
