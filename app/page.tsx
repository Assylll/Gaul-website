import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Globe, Sparkles, Users, Coins, BookOpen, TrendingUp, Shield, Zap, Network } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background gradient effect */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl neural-glow" />
          <div
            className="absolute right-1/4 top-1/4 h-[400px] w-[400px] rounded-full bg-accent/20 blur-3xl neural-glow"
            style={{ animationDelay: "1s" }}
          />
        </div>

        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="text-center">
            <Badge variant="outline" className="mb-4 border-primary/50 text-primary">
              <Sparkles className="mr-1 h-3 w-3" />
              Powered by AI & Web3
            </Badge>
            <h1 className="text-balance text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              GAUL — Global Unified Language
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground sm:text-xl">
              The world's first language created to unite humanity. Every word is an NFT. Every meaning has value.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="/mint">
                  Join the Meaning Economy
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/how-it-works">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-t border-border/40 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary">7,000+</div>
              <div className="mt-2 text-sm text-muted-foreground">Languages Worldwide</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary">90%</div>
              <div className="mt-2 text-sm text-muted-foreground">At Risk of Extinction</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary">8B</div>
              <div className="mt-2 text-sm text-muted-foreground">People to Unite</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary">1</div>
              <div className="mt-2 text-sm text-muted-foreground">Universal Language</div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="border-t border-border/40 bg-card">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">Our Mission</h2>
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
              Preserving cultural heritage while building a unified future
            </p>
          </div>
          <div className="space-y-8 text-pretty leading-relaxed">
            <p>
              We live in a world where more than 7,000 languages divide people. According to UNESCO, there are
              officially 6,809 languages in the world — and this is just the tip of the iceberg: we cannot imagine how
              many more have been lost over the centuries. Most of these languages are in a vulnerable position: about
              90% of them are spoken by less than 100,000 people. There are 357 languages spoken by fewer than 50
              people, and only one native speaker remains in one of the 46 endangered languages.
            </p>
            <p>
              We cannot allow whole parts of cultural memory to die — along with language, stories, songs, knowledge
              about the world and unique ways of thinking disappear. Our goal is to preserve this legacy: document
              languages, support communities, and integrate rare languages into educational and digital platforms. To
              save a language means to preserve an entire human history, but imagine that all 8 billion people can
              understand each other — without translators, without barriers, without misunderstandings.
            </p>
            <p>
              Imagine if every nation had its own numbers. Yes, every nation has its own way of writing numbers. Can you
              imagine how much this would slow down science and human development? Once upon a time it was like this:
              different nations really had their own systems for writing numbers. But look around — today the numbers
              are common, understandable to the whole world. And this is what has allowed science, trade and technology
              to develop rapidly.
            </p>
            <p>
              So why not do the same with the language? One common language will not destroy culture — on the contrary,
              it will help to preserve it. After all, instead of learning several languages at the top, students will be
              able to study one deeply, while immersing themselves in the cultures of the peoples from whose languages
              it was created.
            </p>
            <p>
              In schools, children will not just learn words — they will learn from which country each expression,
              grammatical form or semantic connotation came from. During the 12 years of study, they will get to know at
              least 12 cultures, and the GAUL language will become not just a means of communication, but a living
              symbol of unity and respect for diversity.
            </p>
            <div className="rounded-xl border border-primary/20 bg-primary/5 p-8 text-center">
              <p className="text-lg font-semibold">
                GAUL is not about rejecting differences. This is proof that different roots can grow from the same soil
                and reach for the same sky.
              </p>
              <p className="mt-4 text-lg font-semibold">GAUL is not just a language.</p>
              <p className="mt-2">
                It is a new form of communication developed with the help of artificial intelligence to become a
                universal communication tool for the future world.
              </p>
              <p className="mt-6 text-xl font-bold">One language. One humanity. One future.</p>
            </div>
          </div>
        </div>
      </section>

      {/* The Meaning Economy */}
      <section className="border-t border-border/40">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">The Meaning Economy</h2>
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
              Where language meets value. Every word is an asset, every meaning generates revenue.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <Card className="border-primary/20">
              <CardContent className="p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Coins className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-6 text-xl font-semibold">Own Words as NFTs</h3>
                <p className="mt-2 text-pretty text-muted-foreground leading-relaxed">
                  Mint unique words and become their owner. Each word is a non-fungible token on the blockchain,
                  representing ownership of meaning itself. Trade, sell, or hold your linguistic assets.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <Zap className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Mint words from any of the 7,000+ world languages</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Each word includes etymology, cultural context, and semantic connections</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Build your linguistic portfolio and watch it grow in value</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-primary/20">
              <CardContent className="p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-6 text-xl font-semibold">Earn Royalties</h3>
                <p className="mt-2 text-pretty text-muted-foreground leading-relaxed">
                  When your words are used in AI models, educational platforms, or DAO governance, you earn GAUL Coin.
                  The more meaningful and frequently used your words, the more you earn.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <Zap className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Passive income from AI training and language model usage</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Revenue sharing from educational institutions using GAUL</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Governance rewards for active DAO participation</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-border/40 bg-card">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="text-center">
            <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">The Future of Language</h2>
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
              GAUL combines AI, blockchain, and linguistics to create a universal language for humanity.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl border border-border bg-background p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Sparkles className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-6 text-xl font-semibold">NFT Words</h3>
              <p className="mt-2 text-pretty text-muted-foreground">
                Every word is a unique NFT token. Own words, earn royalties when they're used in AI models and DAO
                ecosystems.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-background p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Globe className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-6 text-xl font-semibold">AI-Powered</h3>
              <p className="mt-2 text-pretty text-muted-foreground">
                Built with artificial intelligence to create semantic connections, meaning maps, and etymological
                insights.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-background p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-6 text-xl font-semibold">DAO Governance</h3>
              <p className="mt-2 text-pretty text-muted-foreground">
                Community-driven language evolution. Vote on proposals, shape the meaning constitution, and earn GAUL
                Coin.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-background p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-6 text-xl font-semibold">Cultural Preservation</h3>
              <p className="mt-2 text-pretty text-muted-foreground">
                Document and preserve endangered languages. Every word carries its etymology, cultural context, and
                historical significance.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-background p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-6 text-xl font-semibold">Blockchain Security</h3>
              <p className="mt-2 text-pretty text-muted-foreground">
                Built on Layer 2 with Scaffold-ETH. Secure, transparent, and immutable ownership of linguistic assets.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-background p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Network className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-6 text-xl font-semibold">Semantic Network</h3>
              <p className="mt-2 text-pretty text-muted-foreground">
                AI-generated meaning maps connect words across cultures, creating a living network of human knowledge.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Preview */}
      <section className="border-t border-border/40">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">How GAUL Works</h2>
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
              A simple three-step process to join the linguistic revolution
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="relative">
              <div className="flex flex-col items-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                  1
                </div>
                <h3 className="mt-6 text-xl font-semibold">Connect Wallet</h3>
                <p className="mt-2 text-pretty text-muted-foreground">
                  Connect your Web3 wallet to access the GAUL platform and start your journey in the meaning economy.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="flex flex-col items-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                  2
                </div>
                <h3 className="mt-6 text-xl font-semibold">Mint Words</h3>
                <p className="mt-2 text-pretty text-muted-foreground">
                  Choose words from any language, mint them as NFTs, and become their owner in the GAUL ecosystem.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="flex flex-col items-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                  3
                </div>
                <h3 className="mt-6 text-xl font-semibold">Earn & Govern</h3>
                <p className="mt-2 text-pretty text-muted-foreground">
                  Earn royalties when your words are used, participate in DAO governance, and shape the future of
                  language.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Button variant="outline" size="lg" asChild>
              <Link href="/how-it-works">
                Learn More About GAUL
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border/40 bg-card">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="text-center">
            <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to Join the Revolution?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
              Start minting words, trading in the marketplace, and participating in the future of human communication.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="/mint">
                  Mint Your First Word
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/marketplace">Explore Marketplace</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
