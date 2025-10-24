"use client"

import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, Users, Coins, Activity } from "lucide-react"

export function MarketplaceStats() {
  const stats = [
    {
      label: "Total Volume",
      value: "1,234 ETH",
      change: "+12.5%",
      icon: Coins,
    },
    {
      label: "Floor Price",
      value: "0.05 ETH",
      change: "+5.2%",
      icon: TrendingUp,
    },
    {
      label: "Total Words",
      value: "8,456",
      change: "+234",
      icon: Activity,
    },
    {
      label: "Owners",
      value: "2,891",
      change: "+89",
      icon: Users,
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
                  <p className="text-xs text-primary mt-1">{stat.change}</p>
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
