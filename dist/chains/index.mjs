// src/chains/index.ts
var CHAIN_DEFS = {
  bsc: {
    key: "bsc",
    chainId: 56,
    label: "BNB Smart Chain",
    shortLabel: "BSC",
    nativeSymbol: "BNB",
    explorerUrl: "https://bscscan.com",
    testnet: false
  },
  ethereum: {
    key: "ethereum",
    chainId: 1,
    label: "Ethereum",
    shortLabel: "ETH",
    nativeSymbol: "ETH",
    explorerUrl: "https://etherscan.io",
    testnet: false
  },
  base: {
    key: "base",
    chainId: 8453,
    label: "Base",
    shortLabel: "Base",
    nativeSymbol: "ETH",
    explorerUrl: "https://basescan.org",
    testnet: false
  },
  sepolia: {
    key: "sepolia",
    chainId: 11155111,
    label: "Sepolia",
    shortLabel: "Sepolia",
    nativeSymbol: "ETH",
    explorerUrl: "https://sepolia.etherscan.io",
    testnet: true
  }
};
var ALL_CHAIN_KEYS = ["bsc", "ethereum", "base", "sepolia"];
var PUBLIC_CHAIN_KEYS = ["bsc", "ethereum", "base"];
var DEFAULT_CHAIN_KEY = "bsc";
var CHAIN_ID_BY_KEY = {
  bsc: CHAIN_DEFS.bsc.chainId,
  ethereum: CHAIN_DEFS.ethereum.chainId,
  base: CHAIN_DEFS.base.chainId,
  sepolia: CHAIN_DEFS.sepolia.chainId
};
var KEY_BY_CHAIN_ID = {
  [CHAIN_DEFS.bsc.chainId]: "bsc",
  [CHAIN_DEFS.ethereum.chainId]: "ethereum",
  [CHAIN_DEFS.base.chainId]: "base",
  [CHAIN_DEFS.sepolia.chainId]: "sepolia"
};
export {
  ALL_CHAIN_KEYS,
  CHAIN_DEFS,
  CHAIN_ID_BY_KEY,
  DEFAULT_CHAIN_KEY,
  KEY_BY_CHAIN_ID,
  PUBLIC_CHAIN_KEYS
};
//# sourceMappingURL=index.mjs.map