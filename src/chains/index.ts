// ---------------------------------------------------------------------------
// @actora/sdk/chains — 链注册表（单一事实源）
// ---------------------------------------------------------------------------
// 只描述「链本身」：key / chainId / 展示名 / 原生币 / 区块浏览器 / 是否测试网。
// 不包含合约地址、RPC、UI 文案——这些由各端（frontend / gateway / mobile）
// 用环境变量合并后自行派生。
//
// 详见 docs/WALLET_AUTH_AND_CHAIN_DESIGN.md §4.1。
// ---------------------------------------------------------------------------

export type ChainKey = 'bsc' | 'ethereum' | 'base' | 'sepolia'

export interface ChainDef {
  key: ChainKey
  chainId: number
  /** 钱包 / 顶栏展示名（与 viem chain.name 对齐） */
  label: string
  /** 紧凑展示名（列表、badge） */
  shortLabel: string
  nativeSymbol: string
  explorerUrl: string
  testnet: boolean
}

export const CHAIN_DEFS: Record<ChainKey, ChainDef> = {
  bsc: {
    key: 'bsc',
    chainId: 56,
    label: 'BNB Smart Chain',
    shortLabel: 'BSC',
    nativeSymbol: 'BNB',
    explorerUrl: 'https://bscscan.com',
    testnet: false,
  },
  ethereum: {
    key: 'ethereum',
    chainId: 1,
    label: 'Ethereum',
    shortLabel: 'ETH',
    nativeSymbol: 'ETH',
    explorerUrl: 'https://etherscan.io',
    testnet: false,
  },
  base: {
    key: 'base',
    chainId: 8453,
    label: 'Base',
    shortLabel: 'Base',
    nativeSymbol: 'ETH',
    explorerUrl: 'https://basescan.org',
    testnet: false,
  },
  sepolia: {
    key: 'sepolia',
    chainId: 11155111,
    label: 'Sepolia',
    shortLabel: 'Sepolia',
    nativeSymbol: 'ETH',
    explorerUrl: 'https://sepolia.etherscan.io',
    testnet: true,
  },
}

/** 全部已知链（含测试网）；顺序即 UI 顺序的默认推导来源。 */
export const ALL_CHAIN_KEYS: readonly ChainKey[] = ['bsc', 'ethereum', 'base', 'sepolia']

/** 生产对外链（订阅 / 支付 / 市场），顺序即 UI 顺序。 */
export const PUBLIC_CHAIN_KEYS: readonly ChainKey[] = ['bsc', 'ethereum', 'base']

/** 业务链缺省值（仅用于展示；写操作必须由调用方显式指定链）。 */
export const DEFAULT_CHAIN_KEY: ChainKey = 'bsc'

export const CHAIN_ID_BY_KEY: Record<ChainKey, number> = {
  bsc: CHAIN_DEFS.bsc.chainId,
  ethereum: CHAIN_DEFS.ethereum.chainId,
  base: CHAIN_DEFS.base.chainId,
  sepolia: CHAIN_DEFS.sepolia.chainId,
}

export const KEY_BY_CHAIN_ID: Record<number, ChainKey> = {
  [CHAIN_DEFS.bsc.chainId]: 'bsc',
  [CHAIN_DEFS.ethereum.chainId]: 'ethereum',
  [CHAIN_DEFS.base.chainId]: 'base',
  [CHAIN_DEFS.sepolia.chainId]: 'sepolia',
}
