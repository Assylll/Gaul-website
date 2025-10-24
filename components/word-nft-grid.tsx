"use client"

import { WordNFTCard } from "@/components/word-nft-card"

interface WordNFTGridProps {
  filter: "all" | "trending" | "recent"
}

// Mock data for word NFTs
const mockWords = [
  {
    id: 1,
    word: "Saudade",
    language: "Portuguese",
    translation: "Deep emotional longing",
    price: "0.15",
    owner: "0x1234...5678",
    image: "/abstract-portuguese-saudade.jpg",
  },
  {
    id: 2,
    word: "Hygge",
    language: "Danish",
    translation: "Cozy contentment and wellbeing",
    price: "0.12",
    owner: "0x8765...4321",
    image: "/cozy-danish-hygge.jpg",
  },
  {
    id: 3,
    word: "Ubuntu",
    language: "Zulu",
    translation: "Humanity towards others",
    price: "0.20",
    owner: "0xabcd...efgh",
    image: "/african-ubuntu-humanity.jpg",
  },
  {
    id: 4,
    word: "Komorebi",
    language: "Japanese",
    translation: "Sunlight filtering through leaves",
    price: "0.18",
    owner: "0x9876...1234",
    image: "/japanese-sunlight-leaves.jpg",
  },
  {
    id: 5,
    word: "Meraki",
    language: "Greek",
    translation: "Soul, creativity, or love in work",
    price: "0.10",
    owner: "0x5555...6666",
    image: "/greek-creative-soul.jpg",
  },
  {
    id: 6,
    word: "Fernweh",
    language: "German",
    translation: "Longing for distant places",
    price: "0.14",
    owner: "0x7777...8888",
    image: "/german-travel-wanderlust.jpg",
  },
  {
    id: 7,
    word: "Mamihlapinatapai",
    language: "Yaghan",
    translation: "Wordless understanding between people",
    price: "0.25",
    owner: "0x9999...0000",
    image: "/connection-understanding-indigenous.jpg",
  },
  {
    id: 8,
    word: "Gökotta",
    language: "Swedish",
    translation: "Wake early to hear birds sing",
    price: "0.11",
    owner: "0xaaaa...bbbb",
    image: "/swedish-morning-birds.jpg",
  },
  {
    id: 9,
    word: "Tsundoku",
    language: "Japanese",
    translation: "Buying books and not reading them",
    price: "0.13",
    owner: "0xcccc...dddd",
    image: "/japanese-books-stack.jpg",
  },
]

export function WordNFTGrid({ filter }: WordNFTGridProps) {
  // In production, this would filter based on the filter prop
  const words = mockWords

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {words.map((word) => (
        <WordNFTCard key={word.id} word={word} />
      ))}
    </div>
  )
}
