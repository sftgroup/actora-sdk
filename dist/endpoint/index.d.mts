import { Address, PublicClient } from 'viem';
import { AgentEndpointSnapshot } from '../passport/index.mjs';

/**
 * MultiEndpointRegistry SDK
 * Multi-chain (BSC / Ethereum / Base + Sepolia) — multi-endpoint management for AI Agents
 *
 * @deprecated 链上 MultiEndpointRegistry 默认不再部署（§188）。端点默认走网关
 * （{@link GatewayEndpointClient}，DB `agent_endpoints`）。本类仅在自托管显式部署
 * MultiEndpointRegistry 时作为 **override** 使用（传入真实合约地址）。
 */

interface EndpointRecord {
    endpointId: bigint;
    agentId: bigint;
    name: string;
    endpointType: string;
    protocol: string;
    url: string;
    description: string;
    isActive: boolean;
    createdAt: bigint;
    updatedAt: bigint;
    createdBy: Address;
}
interface MultiEndpointConfig {
    address: Address;
}
declare class MultiEndpointClient {
    private address;
    private publicClient;
    constructor(config: MultiEndpointConfig, publicClient?: PublicClient);
    setPublicClient(client: PublicClient): void;
    getActiveEndpoints(agentId: bigint): Promise<EndpointRecord[]>;
    getAllEndpoints(agentId: bigint): Promise<EndpointRecord[]>;
    getEndpoint(endpointId: bigint): Promise<EndpointRecord>;
    getStats(agentId: bigint): Promise<[bigint, bigint, bigint, bigint, bigint]>;
    /** Pick best active endpoint for the agent — prefer HTTP, take first active */
    pickBestEndpoint(agentId: bigint): Promise<EndpointRecord | null>;
    /** Pick any active endpoint URL — for MCP connector */
    getBestMCPUrl(agentId: bigint): Promise<string | null>;
}
interface GatewayEndpointClientOptions {
    /** Actora Gateway 基础 URL，例如 https://actora.codes。 */
    baseUrl: string;
    /** 可选：注册用户 JWT（公开读通常不需要）。 */
    accessToken?: string;
    /** 可选：租户 API Key（与 accessToken 二选一）。 */
    apiKey?: string;
}
/**
 * 现行 gateway 后端的 Agent 端点读客户端（**默认通路**）。
 *
 * 读取 `GET /api/v1/agents/:id?chain=` 返回的 `endpoints`（DB `agent_endpoints`），
 * 与 MCP 的 `actora_endpoint_*` 工具同源。链上 MultiEndpointRegistry 仅在自托管
 * 显式部署时作为 override（见 {@link MultiEndpointClient}）。
 */
declare class GatewayEndpointClient {
    private readonly passport;
    constructor(opts: GatewayEndpointClientOptions);
    /** 全部端点（含各探活状态）。 */
    getAllEndpoints(agentId: number, chain?: string): Promise<AgentEndpointSnapshot[]>;
    /** 仅返回探活为 live 的端点。 */
    getActiveEndpoints(agentId: number, chain?: string): Promise<AgentEndpointSnapshot[]>;
    /** 优先返回 live 的 MCP 端点 URL；没有则返回 null。 */
    getBestMCPUrl(agentId: number, chain?: string): Promise<string | null>;
}

export { type EndpointRecord, GatewayEndpointClient, type GatewayEndpointClientOptions, MultiEndpointClient, type MultiEndpointConfig };
