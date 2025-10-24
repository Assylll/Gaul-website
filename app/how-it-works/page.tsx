import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Wallet,
  Sparkles,
  ShoppingCart,
  Vote,
  Coins,
  Globe,
  BookOpen,
  Network,
  TrendingUp,
  Users,
  ArrowRight,
} from "lucide-react"
import Link from "next/link"

export default function HowItWorksPage() {
  return (
    <div className="relative">
      {/* Background gradient effect */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl neural-glow" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-primary/50 text-primary">
            <Sparkles className="mr-1 h-3 w-3" />
            Complete Guide
          </Badge>
          <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">How GAUL Works</h1>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
            A comprehensive guide to understanding and participating in the GAUL ecosystem
          </p>
        </div>

        {/* Getting Started Steps */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">Getting Started in 3 Steps</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <Card className="border-primary/20 relative">
              <div className="absolute -top-4 left-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-xl font-bold text-primary-foreground">
                  1
                </div>
              </div>
              <CardHeader className="pt-12">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <Wallet className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Connect Your Wallet</CardTitle>
                <CardDescription>
                  Connect your Web3 wallet (MetaMask, WalletConnect, etc.) to access the GAUL platform
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Install a Web3 wallet extension</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Click "Connect Wallet" in the navigation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Approve the connection request</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-primary/20 relative">
              <div className="absolute -top-4 left-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-xl font-bold text-primary-foreground">
                  2
                </div>
              </div>
              <CardHeader className="pt-12">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Mint or Buy Words</CardTitle>
                <CardDescription>Create new word NFTs or purchase existing ones from the marketplace</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Choose words from any language</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Add etymology and cultural context</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Browse marketplace for existing words</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-primary/20 relative">
              <div className="absolute -top-4 left-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-xl font-bold text-primary-foreground">
                  3
                </div>
              </div>
              <CardHeader className="pt-12">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <Vote className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Participate & Earn</CardTitle>
                <CardDescription>Vote on proposals, earn royalties, and shape the future of language</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Vote on DAO governance proposals</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Earn royalties from word usage</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Receive GAUL Coin rewards</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Core Features */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">Core Features Explained</h2>
          <div className="space-y-8">
            <Card className="border-primary/20">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                    <Sparkles className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">Word NFTs</CardTitle>
                    <CardDescription className="mt-2">
                      Every word in GAUL is a unique non-fungible token on the blockchain
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pl-20">
                <p className="text-muted-foreground leading-relaxed mb-4">
                  When you mint a word, you create a unique digital asset that represents ownership of that word in the
                  GAUL ecosystem. Each NFT contains rich metadata including etymology, cultural context, pronunciation,
                  and semantic connections to other words.
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-lg border border-border bg-secondary/30 p-4">
                    <h4 className="font-semibold mb-2">What You Own</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• The word as an NFT</li>
                      <li>• All associated metadata</li>
                      <li>• Rights to royalties</li>
                      <li>• Voting power in DAO</li>
                    </ul>
                  </div>
                  <div className="rounded-lg border border-border bg-secondary/30 p-4">
                    <h4 className="font-semibold mb-2">What You Can Do</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• Trade on marketplace</li>
                      <li>• Earn passive income</li>
                      <li>• Contribute to language</li>
                      <li>• Participate in governance</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/20">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                    <Coins className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">The Meaning Economy</CardTitle>
                    <CardDescription className="mt-2">
                      A revolutionary economic model where language creates value
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pl-20">
                <p className="text-muted-foreground leading-relaxed mb-4">
                  GAUL introduces the concept of a "meaning economy" where words have intrinsic value. When your words
                  are used in AI training, educational platforms, or DAO governance, you earn GAUL Coin. The more
                  meaningful and frequently used your words, the more you earn.
                </p>
                <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
                  <h4 className="font-semibold mb-3">Revenue Streams</h4>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <TrendingUp className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">AI Model Training</p>
                        <p className="text-xs text-muted-foreground">
                          Earn when your words are used to train language models
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <BookOpen className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Educational Licensing</p>
                        <p className="text-xs text-muted-foreground">
                          Revenue from schools and institutions using GAUL
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Vote className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">Governance Participation</p>
                        <p className="text-xs text-muted-foreground">Rewards for active DAO participation</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/20">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                    <Network className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">AI-Powered Semantic Network</CardTitle>
                    <CardDescription className="mt-2">
                      Intelligent connections between words across cultures and languages
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pl-20">
                <p className="text-muted-foreground leading-relaxed mb-4">
                  GAUL uses advanced AI to create a living network of semantic connections. Every word is linked to
                  related concepts, etymological roots, and cultural contexts across all languages in the system. This
                  creates a rich, interconnected web of human knowledge.
                </p>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="text-center p-4 rounded-lg border border-border bg-secondary/30">
                    <Globe className="h-8 w-8 text-primary mx-auto mb-2" />
                    <p className="font-semibold text-sm">Cross-Cultural</p>
                    <p className="text-xs text-muted-foreground mt-1">Links across 7,000+ languages</p>
                  </div>
                  <div className="text-center p-4 rounded-lg border border-border bg-secondary/30">
                    <BookOpen className="h-8 w-8 text-primary mx-auto mb-2" />
                    <p className="font-semibold text-sm">Etymology</p>
                    <p className="text-xs text-muted-foreground mt-1">Historical word development</p>
                  </div>
                  <div className="text-center p-4 rounded-lg border border-border bg-secondary/30">
                    <Network className="h-8 w-8 text-primary mx-auto mb-2" />
                    <p className="font-semibold text-sm">Semantic Maps</p>
                    <p className="text-xs text-muted-foreground mt-1">Meaning relationships</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/20">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">DAO Governance</CardTitle>
                    <CardDescription className="mt-2">
                      Community-driven decision making for language evolution
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pl-20">
                <p className="text-muted-foreground leading-relaxed mb-4">
                  GAUL is governed by its community through a Decentralized Autonomous Organization (DAO). Token holders
                  can create and vote on proposals that shape the future of the language, from adding new language
                  support to economic policy changes.
                </p>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 rounded-lg border border-border bg-secondary/30">
                    <div className="flex h-8 w-8 items-center justify-center rounded bg-primary/10 flex-shrink-0">
                      <span className="text-sm font-bold text-primary">1</span>
                    </div>
                    <div>
                      <p className="font-medium text-sm">Create Proposal</p>
                      <p className="text-xs text-muted-foreground">Submit ideas for community consideration</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-lg border border-border bg-secondary/30">
                    <div className="flex h-8 w-8 items-center justify-center rounded bg-primary/10 flex-shrink-0">
                      <span className="text-sm font-bold text-primary">2</span>
                    </div>
                    <div>
                      <p className="font-medium text-sm">Community Discussion</p>
                      <p className="text-xs text-muted-foreground">Debate and refine proposals together</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-lg border border-border bg-secondary/30">
                    <div className="flex h-8 w-8 items-center justify-center rounded bg-primary/10 flex-shrink-0">
                      <span className="text-sm font-bold text-primary">3</span>
                    </div>
                    <div>
                      <p className="font-medium text-sm">Vote & Execute</p>
                      <p className="text-xs text-muted-foreground">Cast votes and implement approved changes</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center">
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-12">
              <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join thousands of language enthusiasts, collectors, and innovators building the future of human
                communication.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild>
                  <Link href="/mint">
                    Start Minting Words
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/marketplace">
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Explore Marketplace
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}
