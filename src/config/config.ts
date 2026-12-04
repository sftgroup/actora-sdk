// ---------------------------------------------------------------------------
// @actora/sdk — Configuration
// ---------------------------------------------------------------------------
// 现行事实源是 Actora Gateway（DB `agent_specs`，§188）：
//   - 默认读 `GatewayConfigClient.getSpec()`（GET /api/v1/agents/:id?chain=）。
//   - 链上 `ConfigurationRegistry` 自部署以来默认**不再部署**，仅在自托管显式
//     部署时作为 **override** 使用（构造 `ConfigurationRegistry` 并传合约地址）。
// ---------------------------------------------------------------------------

import { stringToHex, hexToString } from 'viem'
import type { PublicClient, WalletClient, Address, Hash } from 'viem'
import { CHAIN_ID_BY_KEY, type ChainKey } from '../chains'
import { PassportClient, type AgentSpecSnapshot } from '../passport/passport-client'

const CONFIG_ABI = {
  setConfig: {
    inputs: [{ name: 'key', type: 'string' }, { name: 'value', type: 'bytes' }] as const,
    name: 'setConfig' as const,
    outputs: [] as const,
    stateMutability: 'nonpayable' as const,
    type: 'function' as const,
  },
  getConfig: {
    inputs: [{ name: 'key', type: 'string' }] as const,
    name: 'getConfig' as const,
    outputs: [{ name: '', type: 'bytes' }] as const,
    stateMutability: 'view' as const,
    type: 'function' as const,
  },
  getAllConfig: {
    inputs: [] as const,
    name: 'getAllConfig' as const,
    outputs: [{ name: '', type: 'tuple[]', components: [{ name: 'key', type: 'string' }, { name: 'value', type: 'bytes' }] }] as const,
    stateMutability: 'view' as const,
    type: 'function' as const,
  },
} as const

// ── Known chain configs ────────────────────────────────────────────────────

// Moves these to a separate file when the list grows.

export interface ChainConfig {
  chainId: number
  contracts: {
    identityRegistry: Address
    subscriptionManager: Address
    a2aProtocolRegistry: Address
    reputationRegistry: Address
    /**
     * @deprecated 退役合约（默认不部署，§188）。配置读写默认走 `GatewayConfigClient`
     * （网关 DB `agent_specs`）。仅自托管显式部署 ConfigurationRegistry 时，把地址
     * 作为 override 传入；不应再依赖 `KNOWN_CHAINS` 提供该值（恒为未部署）。
     */
    configurationRegistry?: Address
    /**
     * @deprecated 退役合约（默认不部署，§188）。端点读写默认走 `GatewayEndpointClient`
     * （网关 DB `agent_endpoints`）。仅自托管显式部署 MultiEndpointRegistry 时作为 override。
     */
    multiEndpointRegistry?: Address
  }
  ipfsGateways: string[]
  rpcUrl?: string
  /** 合约是否已部署（false = 预留条目，contracts 为占位地址，部署后填写并置 true）。 */
  deployed?: boolean
}

/**
 * 合约地址表（与 gateway/src/config.ts 的默认值保持一致）。
 *
 * ReputationRegistry 自 2026-10-24 起统一指向官方 canonical 部署
 * `0x8004BAa1…9b63`（三链同地址）；legacy 自研注册表仅剩 Sepolia 测试网。
 * `ReputationRegistry` 适配器会按 `getReputationSummary` 是否存在自动识别
 * legacy / standard 两种实现，故地址切换不需要业务侧改代码。
 *
 * ConfigurationRegistry / MultiEndpointRegistry 默认不再部署（§188），故
 * `contracts` 中不再提供这两个键；配置 / 端点默认走网关（`GatewayConfigClient`
 * / `GatewayEndpointClient`），自托管显式部署时再作为 override 传入地址。
 *
 * key 的取值与 `CHAIN_DEFS`（`@actora/sdk/chains`）一致；chainId 统一由
 * `CHAIN_ID_BY_KEY` 提供，避免 chainId 与链 key 各维护一份。
 */
const CONTRACTS_BY_KEY: Record<ChainKey, ChainConfig['contracts']> = {
  // Sepolia Testnet
  // v3 (deployed 2026-07-13): platformFee=250bps(2.5%), ReentrancyGuard, audit fixes
  sepolia: {
    identityRegistry: '0xe94ad380d3F8d08a7590eda0C84f354a93F96e5F',
    subscriptionManager: '0xC15fE80b9d800abb72121F353a6ae6d6E9077E63',
    a2aProtocolRegistry: '0x309C7447d89f3087A9924BB686d88df020F7e9cB',
    reputationRegistry: '0xeb6B410ea71b8d9dA0c96f6A91d35027CE143DC9',
  },

  // BNB Smart Chain (BSC) Mainnet
  // Chain ID 56, EIP-1559, gas token BNB
  // Agent 市场开通 2026-09-17（DeployBsc.s.sol）
  // 付费层 2026-10-24 换代（DeployCanonicalExtensions.s.sol，block 129441669）：
  //   SM / A2A 为新版（订阅即分账），身份层仍绑 legacy identity（未迁移 canonical）。
  // Explorer: https://bscscan.com
  bsc: {
    identityRegistry: '0x8004A169FB4a3325136EB29fA0ceB6D2e539a432',
    subscriptionManager: '0x5a36150C5865B4dA16218724a1c5668561E4d981',
    a2aProtocolRegistry: '0x97cad48D250C00A394449A5E613773e82b20089D',
    reputationRegistry: '0x8004BAa17C55a88189AE136b182e5fdA19dE9b63',
  },

  // ── Ethereum Mainnet — 已开通（付费层 2026-10-24 换代，block 26259798）──
  ethereum: {
    identityRegistry: '0x8004A169FB4a3325136EB29fA0ceB6D2e539a432',
    subscriptionManager: '0xF3D14ac4D51BC4B7354838af3137248476D540BD',
    a2aProtocolRegistry: '0x5a36150C5865B4dA16218724a1c5668561E4d981',
    reputationRegistry: '0x8004BAa17C55a88189AE136b182e5fdA19dE9b63',
  },
  // ── Base — 已开通（付费层 2026-10-24 换代，block 53011518）──
  base: {
    identityRegistry: '0x8004A169FB4a3325136EB29fA0ceB6D2e539a432',
    subscriptionManager: '0x41A42cDe1bd7AA39a9beB3745Ae08f50e8656B36',
    a2aProtocolRegistry: '0x88cce24854505e2d3DC8625a0Bf27Cca10f901C1',
    reputationRegistry: '0x8004BAa17C55a88189AE136b182e5fdA19dE9b63',
  },
}

/** 链 key → RPC（Sepolia 未配置，调用方需自行补充）。 */
const RPC_BY_KEY: Partial<Record<ChainKey, string>> = {
  bsc: 'https://bsc-rpc.publicnode.com',
  ethereum: 'https://ethereum-rpc.publicnode.com',
  base: 'https://base-rpc.publicnode.com',
}

const IPFS_GATEWAYS = ['ipfs.io', 'gateway.pinata.cloud', 'dweb.link', 'cf-ipfs.com']

/** chainId → 链配置（chainId 全部来自链注册表，不在此处重复写数字）。 */
export const KNOWN_CHAINS: Record<number, ChainConfig> = Object.fromEntries(
  (Object.keys(CONTRACTS_BY_KEY) as ChainKey[]).map((key) => [
    CHAIN_ID_BY_KEY[key],
    {
      chainId: CHAIN_ID_BY_KEY[key],
      contracts: CONTRACTS_BY_KEY[key],
      ipfsGateways: IPFS_GATEWAYS,
      ...(RPC_BY_KEY[key] ? { rpcUrl: RPC_BY_KEY[key] } : {}),
    } satisfies ChainConfig,
  ]),
) as Record<number, ChainConfig>

// ── Config Registry ────────────────────────────────────────────────────────

export interface ConfigRegistryOpts {
  contractAddress: Address
  publicClient: PublicClient
  walletClient: WalletClient
}

/**
 * 链上 ConfigurationRegistry 适配器（**override**）。
 * @deprecated 该合约默认不再部署（§188）。配置读写默认走 {@link GatewayConfigClient}
 * （网关 DB `agent_specs`）。仅当自托管显式部署了 ConfigurationRegistry 时，
 * 才用本类并传入真实合约地址。
 */
export class ConfigurationRegistry {
  private address: Address
  private publicClient: PublicClient
  private walletClient: WalletClient

  constructor(opts: ConfigRegistryOpts) {
    this.address = opts.contractAddress
    this.publicClient = opts.publicClient
    this.walletClient = opts.walletClient
  }

  private get account(): Promise<Address> {
    return this.walletClient.getAddresses().then(a => {
      if (!a[0]) throw new Error('Wallet not connected')
      return a[0]
    })
  }

  async set(key: string, value: string): Promise<Hash> {
    const acct = await this.account
    const { request } = await this.publicClient.simulateContract({
      account: acct,
      address: this.address,
      abi: [CONFIG_ABI.setConfig],
      functionName: 'setConfig',
      args: [key, stringToHex(value)],
    })
    return this.walletClient.writeContract(request)
  }

  async get(key: string): Promise<string> {
    const r = await this.publicClient.readContract({
      address: this.address,
      abi: [CONFIG_ABI.getConfig],
      functionName: 'getConfig',
      args: [key],
    })
    return hexToString(r as `0x${string}`)
  }

  async getAll(): Promise<Record<string, string>> {
    const r = await this.publicClient.readContract({
      address: this.address,
      abi: [CONFIG_ABI.getAllConfig],
      functionName: 'getAllConfig',
    })
    const map: Record<string, string> = {}
    for (const { key, value } of r as { key: string; value: string }[]) {
      map[key] = hexToString(value as `0x${string}`)
    }
    return map
  }
}

// ── Gateway-backed config (default) ─────────────────────────────────────────

export interface GatewayConfigClientOptions {
  /** Actora Gateway 基础 URL，例如 https://actora.codes。 */
  baseUrl: string
  /** 可选：注册用户 JWT（公开读通常不需要）。 */
  accessToken?: string
  /** 可选：租户 API Key（与 accessToken 二选一）。 */
  apiKey?: string
}

/**
 * 现行 gateway 后端的 Agent 配置读客户端（**默认通路**）。
 *
 * 读取 `GET /api/v1/agents/:id?chain=` 返回的 `spec` 快照（DB `agent_specs`）。
 * 与退役的链上 ConfigurationRegistry 相比，网关是当前唯一写入且可读的事实源；
 * 链上合约仅在自托管显式部署时作为 override（见 {@link ConfigurationRegistry}）。
 */
export class GatewayConfigClient {
  private readonly passport: PassportClient

  constructor(opts: GatewayConfigClientOptions) {
    this.passport = new PassportClient(opts)
  }

  /** 读取 Agent 的 spec 快照；Agent 不存在或尚无 spec 时返回 null。 */
  async getSpec(agentId: number, chain?: string): Promise<AgentSpecSnapshot | null> {
    const agent = await this.passport.getAgent(agentId, chain)
    return agent.spec ?? null
  }
}
