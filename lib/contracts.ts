// Smart contract addresses and ABIs
// In production, these would be deployed contract addresses

export const GAUL_WORD_NFT_ADDRESS = "0x0000000000000000000000000000000000000000" // Placeholder

export const GAUL_WORD_NFT_ABI = [
  {
    inputs: [
      { name: "word", type: "string" },
      { name: "language", type: "string" },
      { name: "translation", type: "string" },
      { name: "metadata", type: "string" },
    ],
    name: "mintWord",
    outputs: [{ name: "tokenId", type: "uint256" }],
    stateMutability: "payable",
    type: "function",
  },
  {
    inputs: [{ name: "tokenId", type: "uint256" }],
    name: "ownerOf",
    outputs: [{ name: "owner", type: "address" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ name: "owner", type: "address" }],
    name: "balanceOf",
    outputs: [{ name: "balance", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
] as const

export const MINT_PRICE = "0.01" // ETH
