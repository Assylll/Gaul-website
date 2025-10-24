"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ThumbsUp, ThumbsDown, Clock, User } from "lucide-react"
import { toast } from "sonner"

interface ProposalCardProps {
  proposal: {
    id: number
    title: string
    description: string
    author: string
    votesFor: number
    votesAgainst: number
    totalVotes: number
    quorum: number
    endDate: string
    status: "active" | "passed" | "rejected"
  }
}

export function ProposalCard({ proposal }: ProposalCardProps) {
  const [isVoting, setIsVoting] = useState(false)
  const [hasVoted, setHasVoted] = useState(false)

  const votePercentage = (proposal.totalVotes / proposal.quorum) * 100
  const forPercentage = (proposal.votesFor / proposal.totalVotes) * 100

  const handleVote = async (support: boolean) => {
    setIsVoting(true)
    try {
      // Simulate voting transaction
      await new Promise((resolve) => setTimeout(resolve, 2000))
      setHasVoted(true)
      toast.success(`Vote ${support ? "for" : "against"} recorded successfully!`)
    } catch (error) {
      toast.error("Failed to cast vote")
    } finally {
      setIsVoting(false)
    }
  }

  const getStatusColor = () => {
    switch (proposal.status) {
      case "active":
        return "bg-primary/10 text-primary border-primary/20"
      case "passed":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "rejected":
        return "bg-red-500/10 text-red-500 border-red-500/20"
    }
  }

  return (
    <Card className="border-primary/20">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <CardTitle className="text-xl">{proposal.title}</CardTitle>
            <CardDescription className="mt-2">{proposal.description}</CardDescription>
          </div>
          <Badge variant="outline" className={getStatusColor()}>
            {proposal.status.charAt(0).toUpperCase() + proposal.status.slice(1)}
          </Badge>
        </div>
        <div className="flex items-center gap-4 text-sm text-muted-foreground mt-4">
          <div className="flex items-center gap-1">
            <User className="h-4 w-4" />
            <span>{proposal.author}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>Ends {new Date(proposal.endDate).toLocaleDateString()}</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Voting Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Quorum Progress</span>
            <span className="font-medium">
              {proposal.totalVotes.toLocaleString()} / {proposal.quorum.toLocaleString()} votes
            </span>
          </div>
          <Progress value={votePercentage} className="h-2" />
        </div>

        {/* Vote Distribution */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <ThumbsUp className="h-4 w-4 text-green-500" />
              <span className="text-muted-foreground">For</span>
            </div>
            <span className="font-medium">
              {proposal.votesFor.toLocaleString()} ({forPercentage.toFixed(1)}%)
            </span>
          </div>
          <Progress value={forPercentage} className="h-2 [&>div]:bg-green-500" />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <ThumbsDown className="h-4 w-4 text-red-500" />
              <span className="text-muted-foreground">Against</span>
            </div>
            <span className="font-medium">
              {proposal.votesAgainst.toLocaleString()} ({(100 - forPercentage).toFixed(1)}%)
            </span>
          </div>
          <Progress value={100 - forPercentage} className="h-2 [&>div]:bg-red-500" />
        </div>
      </CardContent>
      {proposal.status === "active" && (
        <CardFooter className="flex gap-3">
          <Button
            className="flex-1 bg-green-500 hover:bg-green-600 text-white"
            onClick={() => handleVote(true)}
            disabled={isVoting || hasVoted}
          >
            <ThumbsUp className="mr-2 h-4 w-4" />
            Vote For
          </Button>
          <Button
            className="flex-1 bg-red-500 hover:bg-red-600 text-white"
            onClick={() => handleVote(false)}
            disabled={isVoting || hasVoted}
          >
            <ThumbsDown className="mr-2 h-4 w-4" />
            Vote Against
          </Button>
        </CardFooter>
      )}
    </Card>
  )
}
