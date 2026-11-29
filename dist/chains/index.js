"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/chains/index.ts
var chains_exports = {};
__export(chains_exports, {
  ALL_CHAIN_KEYS: () => ALL_CHAIN_KEYS,
  CHAIN_DEFS: () => CHAIN_DEFS,
  CHAIN_ID_BY_KEY: () => CHAIN_ID_BY_KEY,
  DEFAULT_CHAIN_KEY: () => DEFAULT_CHAIN_KEY,
  KEY_BY_CHAIN_ID: () => KEY_BY_CHAIN_ID,
  PUBLIC_CHAIN_KEYS: () => PUBLIC_CHAIN_KEYS
});
module.exports = __toCommonJS(chains_exports);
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ALL_CHAIN_KEYS,
  CHAIN_DEFS,
  CHAIN_ID_BY_KEY,
  DEFAULT_CHAIN_KEY,
  KEY_BY_CHAIN_ID,
  PUBLIC_CHAIN_KEYS
});
//# sourceMappingURL=index.js.map