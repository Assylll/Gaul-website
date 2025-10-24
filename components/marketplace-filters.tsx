"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { RotateCcw } from "lucide-react"

const languages = [
  "English",
  "Spanish",
  "Mandarin",
  "Hindi",
  "Arabic",
  "French",
  "Japanese",
  "Portuguese",
  "Russian",
  "German",
]

export function MarketplaceFilters() {
  return (
    <Card className="border-primary/20 sticky top-20">
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle className="text-base">Filters</CardTitle>
        <Button variant="ghost" size="sm" className="h-8 px-2">
          <RotateCcw className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Price Range */}
        <div className="space-y-3">
          <Label className="text-sm font-semibold">Price Range (ETH)</Label>
          <Slider defaultValue={[0, 10]} max={10} step={0.1} className="mt-2" />
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>0 ETH</span>
            <span>10 ETH</span>
          </div>
        </div>

        {/* Language Filter */}
        <div className="space-y-3">
          <Label className="text-sm font-semibold">Language</Label>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {languages.map((language) => (
              <div key={language} className="flex items-center space-x-2">
                <Checkbox id={language} />
                <label
                  htmlFor={language}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                >
                  {language}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Status Filter */}
        <div className="space-y-3">
          <Label className="text-sm font-semibold">Status</Label>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Checkbox id="buy-now" defaultChecked />
              <label
                htmlFor="buy-now"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                Buy Now
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="on-auction" />
              <label
                htmlFor="on-auction"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                On Auction
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="has-offers" />
              <label
                htmlFor="has-offers"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                Has Offers
              </label>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
