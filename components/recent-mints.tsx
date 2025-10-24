"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Globe, Clock } from "lucide-react"

const recentMints = [
  {
    id: 1,
    word: "Saudade",
    language: "Portuguese",
    translation: "Deep emotional longing",
    minter: "0x1234...5678",
    time: "2 minutes ago",
  },
  {
    id: 2,
    word: "Hygge",
    language: "Danish",
    translation: "Cozy contentment",
    minter: "0x8765...4321",
    time: "15 minutes ago",
  },
  {
    id: 3,
    word: "Ubuntu",
    language: "Zulu",
    translation: "Humanity towards others",
    minter: "0xabcd...efgh",
    time: "1 hour ago",
  },
  {
    id: 4,
    word: "Komorebi",
    language: "Japanese",
    translation: "Sunlight through leaves",
    minter: "0x9876...1234",
    time: "2 hours ago",
  },
  {
    id: 5,
    word: "Meraki",
    language: "Greek",
    translation: "Soul in creative work",
    minter: "0x5555...6666",
    time: "3 hours ago",
  },
]

export function RecentMints() {
  return (
    <Card className="border-primary/20">
      <CardHeader>
        <CardTitle className="text-lg">Recent Mints</CardTitle>
        <CardDescription>Latest words minted by the community</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[600px] pr-4">
          <div className="space-y-4">
            {recentMints.map((mint) => (
              <div
                key={mint.id}
                className="rounded-lg border border-border bg-card p-4 transition-colors hover:bg-secondary/50"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold truncate">{mint.word}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{mint.translation}</p>
                  </div>
                  <Badge variant="outline" className="flex-shrink-0">
                    <Globe className="mr-1 h-3 w-3" />
                    {mint.language}
                  </Badge>
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                  <span className="truncate">{mint.minter}</span>
                  <span className="flex items-center gap-1 flex-shrink-0">
                    <Clock className="h-3 w-3" />
                    {mint.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
