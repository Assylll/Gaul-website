"use client"

import { ProposalCard } from "@/components/proposal-card"

interface ProposalsListProps {
  status: "active" | "passed" | "rejected"
}

const mockProposals = {
  active: [
    {
      id: 1,
      title: "Add Swahili Language Support",
      description:
        "Proposal to integrate Swahili language into the GAUL ecosystem with full AI-powered semantic mapping and cultural context documentation.",
      author: "0x1234...5678",
      votesFor: 1234,
      votesAgainst: 456,
      totalVotes: 1690,
      quorum: 2000,
      endDate: "2025-02-15",
      status: "active" as const,
    },
    {
      id: 2,
      title: "Increase Minting Rewards by 20%",
      description:
        "Proposal to increase GAUL Coin rewards for minting new words to incentivize more language preservation efforts.",
      author: "0x8765...4321",
      votesFor: 890,
      votesAgainst: 234,
      totalVotes: 1124,
      quorum: 2000,
      endDate: "2025-02-18",
      status: "active" as const,
    },
    {
      id: 3,
      title: "Partnership with UNESCO",
      description:
        "Proposal to establish an official partnership with UNESCO for endangered language preservation and documentation.",
      author: "0xabcd...efgh",
      votesFor: 2100,
      votesAgainst: 145,
      totalVotes: 2245,
      quorum: 2000,
      endDate: "2025-02-20",
      status: "active" as const,
    },
  ],
  passed: [
    {
      id: 4,
      title: "Implement AI Semantic Mapping v2",
      description:
        "Upgrade the AI system to provide deeper semantic connections and improved etymology tracking across all languages.",
      author: "0x9876...1234",
      votesFor: 3456,
      votesAgainst: 234,
      totalVotes: 3690,
      quorum: 2000,
      endDate: "2025-01-30",
      status: "passed" as const,
    },
    {
      id: 5,
      title: "Launch GAUL Academy",
      description:
        "Create an educational platform for teaching GAUL language and cultural contexts to students worldwide.",
      author: "0x5555...6666",
      votesFor: 2890,
      votesAgainst: 456,
      totalVotes: 3346,
      quorum: 2000,
      endDate: "2025-01-25",
      status: "passed" as const,
    },
  ],
  rejected: [
    {
      id: 6,
      title: "Remove Minting Fees",
      description: "Proposal to completely remove all minting fees for word NFTs to encourage more participation.",
      author: "0x7777...8888",
      votesFor: 456,
      votesAgainst: 2345,
      totalVotes: 2801,
      quorum: 2000,
      endDate: "2025-01-20",
      status: "rejected" as const,
    },
  ],
}

export function ProposalsList({ status }: ProposalsListProps) {
  const proposals = mockProposals[status]

  if (proposals.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No {status} proposals at this time.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {proposals.map((proposal) => (
        <ProposalCard key={proposal.id} proposal={proposal} />
      ))}
    </div>
  )
}
