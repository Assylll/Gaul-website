import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Globe, Heart, Users, Sparkles, Target, Lightbulb, Shield, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="relative">
      {/* Background gradient effect */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute right-1/3 top-0 h-[500px] w-[500px] rounded-full bg-accent/10 blur-3xl neural-glow" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-primary/50 text-primary">
            <Heart className="mr-1 h-3 w-3" />
            Our Story
          </Badge>
          <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">About GAUL</h1>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
            Building a universal language to unite humanity while preserving cultural heritage
          </p>
        </div>

        {/* Mission Statement */}
        <section className="mb-20">
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-8 sm:p-12">
              <div className="text-center max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
                <p className="text-lg leading-relaxed text-muted-foreground mb-6">
                  GAUL exists to create a universal language that unites all of humanity while preserving the rich
                  cultural heritage embedded in the world's 7,000+ languages. We believe that language should be a
                  bridge, not a barrier.
                </p>
                <p className="text-xl font-semibold text-primary">One language. One humanity. One future.</p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* The Problem */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">The Challenge We're Solving</h2>
          <div className="grid gap-8 md:grid-cols-2">
            <Card className="border-primary/20">
              <CardContent className="p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-red-500/10 mb-4">
                  <Globe className="h-6 w-6 text-red-500" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Language Extinction Crisis</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  According to UNESCO, 90% of the world's languages are spoken by fewer than 100,000 people. 357
                  languages have fewer than 50 speakers, and 46 languages have only one native speaker remaining.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  When a language dies, we lose entire cultural memories, stories, songs, and unique ways of thinking
                  about the world.
                </p>
              </CardContent>
            </Card>

            <Card className="border-primary/20">
              <CardContent className="p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-yellow-500/10 mb-4">
                  <Users className="h-6 w-6 text-yellow-500" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Communication Barriers</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  With 7,000+ languages dividing humanity, we face constant barriers in communication, collaboration,
                  and understanding. Imagine if every nation had its own number system—science and progress would be
                  impossible.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Just as universal numbers enabled scientific advancement, a universal language can accelerate human
                  progress while respecting cultural diversity.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Our Solution */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">Our Solution</h2>
          <div className="space-y-6">
            <Card className="border-primary/20">
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                    <Sparkles className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3">AI-Powered Universal Language</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      GAUL is built using advanced artificial intelligence to create a language that draws from all
                      world languages. Every word carries its etymology, cultural context, and semantic connections,
                      creating a living bridge between cultures rather than replacing them.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/20">
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Blockchain-Based Preservation</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      By tokenizing words as NFTs on the blockchain, we create an immutable record of linguistic
                      heritage. Each word becomes a digital artifact that can never be lost, ensuring cultural memory
                      survives for future generations.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/20">
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Community Governance</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      GAUL is not controlled by any single entity. Through DAO governance, the global community decides
                      how the language evolves, which languages to prioritize for preservation, and how resources are
                      allocated.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Core Values */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">Our Core Values</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Card className="border-primary/20 text-center">
              <CardContent className="p-8">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mx-auto mb-4">
                  <Globe className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Unity in Diversity</h3>
                <p className="text-sm text-muted-foreground">
                  Bringing people together while celebrating cultural differences
                </p>
              </CardContent>
            </Card>

            <Card className="border-primary/20 text-center">
              <CardContent className="p-8">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mx-auto mb-4">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Cultural Preservation</h3>
                <p className="text-sm text-muted-foreground">Protecting endangered languages and cultural heritage</p>
              </CardContent>
            </Card>

            <Card className="border-primary/20 text-center">
              <CardContent className="p-8">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mx-auto mb-4">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Community First</h3>
                <p className="text-sm text-muted-foreground">Decentralized governance by the global community</p>
              </CardContent>
            </Card>

            <Card className="border-primary/20 text-center">
              <CardContent className="p-8">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mx-auto mb-4">
                  <Lightbulb className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Innovation</h3>
                <p className="text-sm text-muted-foreground">Leveraging AI and blockchain for language evolution</p>
              </CardContent>
            </Card>

            <Card className="border-primary/20 text-center">
              <CardContent className="p-8">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mx-auto mb-4">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Transparency</h3>
                <p className="text-sm text-muted-foreground">Open-source, on-chain, and community-auditable</p>
              </CardContent>
            </Card>

            <Card className="border-primary/20 text-center">
              <CardContent className="p-8">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mx-auto mb-4">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Long-term Vision</h3>
                <p className="text-sm text-muted-foreground">Building for generations, not just today</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Vision for the Future */}
        <section className="mb-20">
          <Card className="border-primary/20">
            <CardContent className="p-8 sm:p-12">
              <h2 className="text-3xl font-bold text-center mb-8">Our Vision for the Future</h2>
              <div className="max-w-4xl mx-auto space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  We envision a world where every child learns GAUL in school alongside their native language. During
                  their 12 years of education, they'll discover at least 12 different cultures through the words they
                  learn—understanding where each expression, grammatical form, and semantic nuance originated.
                </p>
                <p>
                  GAUL will become more than a communication tool—it will be a living symbol of unity and respect for
                  diversity. Students won't just learn words; they'll learn the stories, histories, and worldviews of
                  peoples from every corner of the globe.
                </p>
                <p>
                  Through the meaning economy, language preservation becomes economically sustainable. Communities
                  maintaining endangered languages will be rewarded for their contributions, creating incentives for
                  cultural preservation that align with economic reality.
                </p>
                <p className="text-lg font-semibold text-primary text-center pt-4">
                  GAUL is proof that different roots can grow from the same soil and reach for the same sky.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* CTA Section */}
        <section className="text-center">
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-12">
              <h2 className="text-3xl font-bold mb-4">Join the Movement</h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Be part of the linguistic revolution. Help us build a future where language unites rather than divides.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild>
                  <Link href="/mint">
                    Start Contributing
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/dao">Join the DAO</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}
