import { Address, PublicClient, WalletClient, Hash } from 'viem';
import { AgentSpecSnapshot } from './passport/index.mjs';

interface ChainConfig {
    chainId: number;
    contracts: {
        identityRegistry: Address;
        subscriptionManager: Address;
        a2aProtocolRegistry: Address;
        reputationRegistry: Address;
        /**
         * @deprecated 退役合约（默认不部署，§188）。配置读写默认走 `GatewayConfigClient`
         * （网关 DB `agent_specs`）。仅自托管显式部署 ConfigurationRegistry 时，把地址
         * 作为 override 传入；不应再依赖 `KNOWN_CHAINS` 提供该值（恒为未部署）。
         */
        configurationRegistry?: Address;
        /**
         * @deprecated 退役合约（默认不部署，§188）。端点读写默认走 `GatewayEndpointClient`
         * （网关 DB `agent_endpoints`）。仅自托管显式部署 MultiEndpointRegistry 时作为 override。
         */
        multiEndpointRegistry?: Address;
    };
    ipfsGateways: string[];
    rpcUrl?: string;
    /** 合约是否已部署（false = 预留条目，contracts 为占位地址，部署后填写并置 true）。 */
    deployed?: boolean;
}
/** chainId → 链配置（chainId 全部来自链注册表，不在此处重复写数字）。 */
declare const KNOWN_CHAINS: Record<number, ChainConfig>;
interface ConfigRegistryOpts {
    contractAddress: Address;
    publicClient: PublicClient;
    walletClient: WalletClient;
}
/**
 * 链上 ConfigurationRegistry 适配器（**override**）。
 * @deprecated 该合约默认不再部署（§188）。配置读写默认走 {@link GatewayConfigClient}
 * （网关 DB `agent_specs`）。仅当自托管显式部署了 ConfigurationRegistry 时，
 * 才用本类并传入真实合约地址。
 */
declare class ConfigurationRegistry {
    private address;
    private publicClient;
    private walletClient;
    constructor(opts: ConfigRegistryOpts);
    private get account();
    set(key: string, value: string): Promise<Hash>;
    get(key: string): Promise<string>;
    getAll(): Promise<Record<string, string>>;
}
interface GatewayConfigClientOptions {
    /** Actora Gateway 基础 URL，例如 https://actora.codes。 */
    baseUrl: string;
    /** 可选：注册用户 JWT（公开读通常不需要）。 */
    accessToken?: string;
    /** 可选：租户 API Key（与 accessToken 二选一）。 */
    apiKey?: string;
}
/**
 * 现行 gateway 后端的 Agent 配置读客户端（**默认通路**）。
 *
 * 读取 `GET /api/v1/agents/:id?chain=` 返回的 `spec` 快照（DB `agent_specs`）。
 * 与退役的链上 ConfigurationRegistry 相比，网关是当前唯一写入且可读的事实源；
 * 链上合约仅在自托管显式部署时作为 override（见 {@link ConfigurationRegistry}）。
 */
declare class GatewayConfigClient {
    private readonly passport;
    constructor(opts: GatewayConfigClientOptions);
    /** 读取 Agent 的 spec 快照；Agent 不存在或尚无 spec 时返回 null。 */
    getSpec(agentId: number, chain?: string): Promise<AgentSpecSnapshot | null>;
}

export { type ChainConfig as C, GatewayConfigClient as G, KNOWN_CHAINS as K, type ConfigRegistryOpts as a, ConfigurationRegistry as b, type GatewayConfigClientOptions as c };
