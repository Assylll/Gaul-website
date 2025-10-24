"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Loader2, Sparkles, CheckCircle2 } from "lucide-react"
import { toast } from "sonner"

const mintFormSchema = z.object({
  word: z.string().min(1, "Word is required").max(100, "Word is too long"),
  language: z.string().min(1, "Language is required"),
  translation: z.string().min(1, "Translation is required"),
  etymology: z.string().optional(),
  culturalContext: z.string().optional(),
  pronunciation: z.string().optional(),
})

type MintFormValues = z.infer<typeof mintFormSchema>

const languages = [
  "English",
  "Spanish",
  "Mandarin Chinese",
  "Hindi",
  "Arabic",
  "French",
  "Russian",
  "Portuguese",
  "Japanese",
  "German",
  "Korean",
  "Italian",
  "Turkish",
  "Vietnamese",
  "Polish",
  "Ukrainian",
  "Swahili",
  "Tamil",
  "Thai",
  "Greek",
  "Other",
]

export function MintWordForm() {
  const [isGenerating, setIsGenerating] = useState(false)
  const [isMinting, setIsMinting] = useState(false)
  const [mintSuccess, setMintSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    reset,
  } = useForm<MintFormValues>({
    resolver: zodResolver(mintFormSchema),
  })

  const selectedLanguage = watch("language")

  const handleGenerateMetadata = async () => {
    const word = watch("word")
    const language = watch("language")

    if (!word || !language) {
      toast.error("Please enter a word and select a language first")
      return
    }

    setIsGenerating(true)
    try {
      // Simulate AI generation - in production, this would call an AI API
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Mock generated data
      setValue("etymology", `From ${language} root meaning "essence" or "core concept"`)
      setValue(
        "culturalContext",
        `This word holds significant cultural importance in ${language}-speaking communities, often used in traditional contexts.`,
      )
      setValue("pronunciation", "GAH-ool")

      toast.success("Metadata generated successfully!")
    } catch (error) {
      toast.error("Failed to generate metadata")
    } finally {
      setIsGenerating(false)
    }
  }

  const onSubmit = async (data: MintFormValues) => {
    setIsMinting(true)
    try {
      // Simulate minting transaction - in production, this would interact with smart contract
      await new Promise((resolve) => setTimeout(resolve, 3000))

      console.log("Minting word:", data)
      setMintSuccess(true)
      toast.success("Word minted successfully!")

      // Reset form after 2 seconds
      setTimeout(() => {
        reset()
        setMintSuccess(false)
      }, 2000)
    } catch (error) {
      toast.error("Failed to mint word")
    } finally {
      setIsMinting(false)
    }
  }

  return (
    <Card className="border-primary/20">
      <CardHeader>
        <CardTitle>Create Word NFT</CardTitle>
        <CardDescription>Fill in the details to mint your word as a unique NFT on the blockchain</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Word Input */}
          <div className="space-y-2">
            <Label htmlFor="word">
              Word <span className="text-destructive">*</span>
            </Label>
            <Input id="word" placeholder="Enter the word you want to mint" {...register("word")} disabled={isMinting} />
            {errors.word && <p className="text-sm text-destructive">{errors.word.message}</p>}
          </div>

          {/* Language Select */}
          <div className="space-y-2">
            <Label htmlFor="language">
              Language <span className="text-destructive">*</span>
            </Label>
            <Select onValueChange={(value) => setValue("language", value)} disabled={isMinting}>
              <SelectTrigger>
                <SelectValue placeholder="Select language" />
              </SelectTrigger>
              <SelectContent>
                {languages.map((lang) => (
                  <SelectItem key={lang} value={lang}>
                    {lang}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.language && <p className="text-sm text-destructive">{errors.language.message}</p>}
          </div>

          {/* Translation */}
          <div className="space-y-2">
            <Label htmlFor="translation">
              English Translation <span className="text-destructive">*</span>
            </Label>
            <Input
              id="translation"
              placeholder="What does this word mean in English?"
              {...register("translation")}
              disabled={isMinting}
            />
            {errors.translation && <p className="text-sm text-destructive">{errors.translation.message}</p>}
          </div>

          {/* AI Generate Button */}
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleGenerateMetadata}
              disabled={isGenerating || isMinting}
              className="w-full bg-transparent"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating with AI...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate Metadata with AI
                </>
              )}
            </Button>
          </div>

          {/* Etymology */}
          <div className="space-y-2">
            <Label htmlFor="etymology">Etymology (Optional)</Label>
            <Textarea
              id="etymology"
              placeholder="Origin and historical development of the word"
              {...register("etymology")}
              disabled={isMinting}
              rows={3}
            />
          </div>

          {/* Cultural Context */}
          <div className="space-y-2">
            <Label htmlFor="culturalContext">Cultural Context (Optional)</Label>
            <Textarea
              id="culturalContext"
              placeholder="Cultural significance and usage context"
              {...register("culturalContext")}
              disabled={isMinting}
              rows={3}
            />
          </div>

          {/* Pronunciation */}
          <div className="space-y-2">
            <Label htmlFor="pronunciation">Pronunciation (Optional)</Label>
            <Input
              id="pronunciation"
              placeholder="Phonetic pronunciation guide"
              {...register("pronunciation")}
              disabled={isMinting}
            />
          </div>

          {/* Mint Cost */}
          <div className="rounded-lg border border-border bg-secondary/30 p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Minting Cost</span>
              <Badge variant="outline" className="text-base">
                0.01 ETH
              </Badge>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Plus network gas fees. You will earn royalties when your word is used in AI models and DAO governance.
            </p>
          </div>

          {/* Submit Button */}
          <Button type="submit" className="w-full" size="lg" disabled={isMinting || mintSuccess}>
            {isMinting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Minting Word NFT...
              </>
            ) : mintSuccess ? (
              <>
                <CheckCircle2 className="mr-2 h-4 w-4" />
                Minted Successfully!
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Mint Word NFT
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
