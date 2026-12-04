/**
 * MultiEndpointRegistry SDK
 * Multi-chain (BSC / Ethereum / Base + Sepolia) — multi-endpoint management for AI Agents
 *
 * @deprecated 链上 MultiEndpointRegistry 默认不再部署（§188）。端点默认走网关
 * （{@link GatewayEndpointClient}，DB `agent_endpoints`）。本类仅在自托管显式部署
 * MultiEndpointRegistry 时作为 **override** 使用（传入真实合约地址）。
 */
import { type PublicClient, type WalletClient, type Address, type Hash, type Chain } from 'viem'
import { PassportClient, type AgentEndpointSnapshot } from '../passport/passport-client'

export interface EndpointRecord {
  endpointId: bigint
  agentId: bigint
  name: string
  endpointType: string
  protocol: string
  url: string
  description: string
  isActive: boolean
  createdAt: bigint
  updatedAt: bigint
  createdBy: Address
}

export interface MultiEndpointConfig {
  address: Address
}

const ABI = [
  {
    name: 'getActiveAgentEndpoints',
    type: 'function',
    stateMutability: 'view',
    inputs: [{ name: 'agentId', type: 'uint256' }],
    outputs: [{
      type: 'tuple[]',
      components: [
        { name: 'endpointId', type: 'uint256' },
        { name: 'agentId', type: 'uint256' },
        { name: 'name', type: 'string' },
        { name: 'endpointType', type: 'string' },
        { name: 'protocol', type: 'string' },
        { name: 'url', type: 'string' },
        { name: 'description', type: 'string' },
        { name: 'isActive', type: 'bool' },
        { name: 'createdAt', type: 'uint256' },
        { name: 'updatedAt', type: 'uint256' },
        { name: 'createdBy', type: 'address' },
      ]
    }],
  },
  {
    name: 'getAgentEndpoints',
    type: 'function',
    stateMutability: 'view',
    inputs: [{ name: 'agentId', type: 'uint256' }],
    outputs: [{
      type: 'tuple[]',
      components: [
        { name: 'endpointId', type: 'uint256' },
        { name: 'agentId', type: 'uint256' },
        { name: 'name', type: 'string' },
        { name: 'endpointType', type: 'string' },
        { name: 'protocol', type: 'string' },
        { name: 'url', type: 'string' },
        { name: 'description', type: 'string' },
        { name: 'isActive', type: 'bool' },
        { name: 'createdAt', type: 'uint256' },
        { name: 'updatedAt', type: 'uint256' },
        { name: 'createdBy', type: 'address' },
      ]
    }],
  },
  {
    name: 'createEndpoint',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'agentId', type: 'uint256' },
      { name: 'name', type: 'string' },
      { name: 'endpointType', type: 'string' },
      { name: 'protocol', type: 'string' },
      { name: 'url', type: 'string' },
      { name: 'description', type: 'string' },
    ],
    outputs: [{ name: 'endpointId', type: 'uint256' }],
  },
  {
    name: 'getEndpoint',
    type: 'function',
    stateMutability: 'view',
    inputs: [{ name: 'endpointId', type: 'uint256' }],
    outputs: [{
      type: 'tuple',
      components: [
        { name: 'endpointId', type: 'uint256' },
        { name: 'agentId', type: 'uint256' },
        { name: 'name', type: 'string' },
        { name: 'endpointType', type: 'string' },
        { name: 'protocol', type: 'string' },
        { name: 'url', type: 'string' },
        { name: 'description', type: 'string' },
        { name: 'isActive', type: 'bool' },
        { name: 'createdAt', type: 'uint256' },
        { name: 'updatedAt', type: 'uint256' },
        { name: 'createdBy', type: 'address' },
      ]
    }],
  },
  {
    name: 'getSupportedProtocols',
    type: 'function',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ type: 'string[]' }],
  },
  {
    name: 'getAgentEndpointStats',
    type: 'function',
    stateMutability: 'view',
    inputs: [{ name: 'agentId', type: 'uint256' }],
    outputs: [
      { name: 'totalEndpoints', type: 'uint256' },
      { name: 'activeEndpoints', type: 'uint256' },
      { name: 'httpEndpoints', type: 'uint256' },
      { name: 'websocketEndpoints', type: 'uint256' },
      { name: 'grpcEndpoints', type: 'uint256' },
    ],
  },
] as const

export class MultiEndpointClient {
  private address: Address
  private publicClient: PublicClient | null

  constructor(config: MultiEndpointConfig, publicClient?: PublicClient) {
    this.address = config.address
    this.publicClient = publicClient ?? null
  }

  setPublicClient(client: PublicClient) {
    this.publicClient = client
  }

  async getActiveEndpoints(agentId: bigint): Promise<EndpointRecord[]> {
    if (!this.publicClient) throw new Error('publicClient not set')
    return (await this.publicClient.readContract({
      address: this.address,
      abi: ABI,
      functionName: 'getActiveAgentEndpoints',
      args: [agentId],
    })) as EndpointRecord[]
  }

  async getAllEndpoints(agentId: bigint): Promise<EndpointRecord[]> {
    if (!this.publicClient) throw new Error('publicClient not set')
    return (await this.publicClient.readContract({
      address: this.address,
      abi: ABI,
      functionName: 'getAgentEndpoints',
      args: [agentId],
    })) as EndpointRecord[]
  }

  async getEndpoint(endpointId: bigint): Promise<EndpointRecord> {
    if (!this.publicClient) throw new Error('publicClient not set')
    return (await this.publicClient.readContract({
      address: this.address,
      abi: ABI,
      functionName: 'getEndpoint',
      args: [endpointId],
    })) as EndpointRecord
  }

  async getStats(agentId: bigint) {
    if (!this.publicClient) throw new Error('publicClient not set')
    return (await this.publicClient.readContract({
      address: this.address,
      abi: ABI,
      functionName: 'getAgentEndpointStats',
      args: [agentId],
    })) as [bigint, bigint, bigint, bigint, bigint]
  }

  /** Pick best active endpoint for the agent — prefer HTTP, take first active */
  async pickBestEndpoint(agentId: bigint): Promise<EndpointRecord | null> {
    const endpoints = await this.getActiveEndpoints(agentId)
    if (endpoints.length === 0) return null
    // prefer HTTP endpoints
    const http = endpoints.find(e => e.protocol === 'HTTP')
    return http ?? endpoints[0] ?? null
  }

  /** Pick any active endpoint URL — for MCP connector */
  async getBestMCPUrl(agentId: bigint): Promise<string | null> {
    const best = await this.pickBestEndpoint(agentId)
    return best?.url ?? null
  }
}

// ── Gateway-backed endpoints (default) ──────────────────────────────────────

export interface GatewayEndpointClientOptions {
  /** Actora Gateway 基础 URL，例如 https://actora.codes。 */
  baseUrl: string
  /** 可选：注册用户 JWT（公开读通常不需要）。 */
  accessToken?: string
  /** 可选：租户 API Key（与 accessToken 二选一）。 */
  apiKey?: string
}

/**
 * 现行 gateway 后端的 Agent 端点读客户端（**默认通路**）。
 *
 * 读取 `GET /api/v1/agents/:id?chain=` 返回的 `endpoints`（DB `agent_endpoints`），
 * 与 MCP 的 `actora_endpoint_*` 工具同源。链上 MultiEndpointRegistry 仅在自托管
 * 显式部署时作为 override（见 {@link MultiEndpointClient}）。
 */
export class GatewayEndpointClient {
  private readonly passport: PassportClient

  constructor(opts: GatewayEndpointClientOptions) {
    this.passport = new PassportClient(opts)
  }

  /** 全部端点（含各探活状态）。 */
  async getAllEndpoints(agentId: number, chain?: string): Promise<AgentEndpointSnapshot[]> {
    const agent = await this.passport.getAgent(agentId, chain)
    return agent.endpoints ?? []
  }

  /** 仅返回探活为 live 的端点。 */
  async getActiveEndpoints(agentId: number, chain?: string): Promise<AgentEndpointSnapshot[]> {
    const endpoints = await this.getAllEndpoints(agentId, chain)
    return endpoints.filter((e) => e.status === 'live')
  }

  /** 优先返回 live 的 MCP 端点 URL；没有则返回 null。 */
  async getBestMCPUrl(agentId: number, chain?: string): Promise<string | null> {
    const endpoints = await this.getActiveEndpoints(agentId, chain)
    const mcp = endpoints.find((e) => e.kind === 'mcp')
    return mcp?.url ?? null
  }
}
