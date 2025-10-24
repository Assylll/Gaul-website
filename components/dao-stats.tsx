"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Vote, FileText, Users, Coins } from "lucide-react"

export function DAOStats() {
  const stats = [
    {
      label: "Active Proposals",
      value: "12",
      icon: FileText,
    },
    {
      label: "Total Votes Cast",
      value: "8,456",
      icon: Vote,
    },
    {
      label: "DAO Members",
      value: "2,891",
      icon: Users,
    },
    {
      label: "Treasury",
      value: "456 ETH",
      icon: Coins,
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.label} className="border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
