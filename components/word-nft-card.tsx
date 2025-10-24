"use client"

import { useState } from "react"
import Image from "next/image"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Globe, ShoppingCart } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { toast } from "sonner"

interface WordNFTCardProps {
  word: {
    id: number
    word: string
    language: string
    translation: string
    price: string
    owner: string
    image: string
  }
}

export function WordNFTCard({ word }: WordNFTCardProps) {
  const [showBuyDialog, setShowBuyDialog] = useState(false)
  const [isPurchasing, setIsPurchasing] = useState(false)

  const handlePurchase = async () => {
    setIsPurchasing(true)
    try {
      // Simulate purchase transaction
      await new Promise((resolve) => setTimeout(resolve, 2000))
      toast.success(`Successfully purchased "${word.word}"!`)
      setShowBuyDialog(false)
    } catch (error) {
      toast.error("Purchase failed. Please try again.")
    } finally {
      setIsPurchasing(false)
    }
  }

  return (
    <>
      <Card className="group overflow-hidden border-primary/20 transition-all hover:border-primary/40 hover:shadow-lg">
        <div className="relative aspect-square overflow-hidden bg-secondary/30">
          <Image
            src={word.image || "/placeholder.svg"}
            alt={word.word}
            fill
            className="object-cover transition-transform group-hover:scale-105"
          />
          <div className="absolute top-3 right-3">
            <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm">
              <Globe className="mr-1 h-3 w-3" />
              {word.language}
            </Badge>
          </div>
        </div>
        <CardContent className="p-4">
          <h3 className="text-xl font-bold truncate">{word.word}</h3>
          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{word.translation}</p>
          <div className="mt-3 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Price</p>
              <p className="text-lg font-bold">{word.price} ETH</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Owner</p>
              <p className="text-xs font-mono">{word.owner}</p>
            </div>
          </div>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <Button className="w-full" onClick={() => setShowBuyDialog(true)}>
            <ShoppingCart className="mr-2 h-4 w-4" />
            Buy Now
          </Button>
        </CardFooter>
      </Card>

      <Dialog open={showBuyDialog} onOpenChange={setShowBuyDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Purchase Word NFT</DialogTitle>
            <DialogDescription>
              You are about to purchase "{word.word}" from {word.owner}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="rounded-lg border border-border bg-secondary/30 p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Word</span>
                <span className="font-semibold">{word.word}</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Language</span>
                <span className="font-semibold">{word.language}</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Price</span>
                <span className="font-semibold">{word.price} ETH</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Gas Fee (est.)</span>
                <span className="font-semibold">0.002 ETH</span>
              </div>
            </div>
            <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
              <div className="flex items-center justify-between">
                <span className="font-semibold">Total</span>
                <span className="text-xl font-bold">{(Number.parseFloat(word.price) + 0.002).toFixed(3)} ETH</span>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowBuyDialog(false)} disabled={isPurchasing}>
              Cancel
            </Button>
            <Button onClick={handlePurchase} disabled={isPurchasing}>
              {isPurchasing ? "Processing..." : "Confirm Purchase"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
