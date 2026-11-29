type ChainKey = 'bsc' | 'ethereum' | 'base' | 'sepolia';
interface ChainDef {
    key: ChainKey;
    chainId: number;
    /** 钱包 / 顶栏展示名（与 viem chain.name 对齐） */
    label: string;
    /** 紧凑展示名（列表、badge） */
    shortLabel: string;
    nativeSymbol: string;
    explorerUrl: string;
    testnet: boolean;
}
declare const CHAIN_DEFS: Record<ChainKey, ChainDef>;
/** 全部已知链（含测试网）；顺序即 UI 顺序的默认推导来源。 */
declare const ALL_CHAIN_KEYS: readonly ChainKey[];
/** 生产对外链（订阅 / 支付 / 市场），顺序即 UI 顺序。 */
declare const PUBLIC_CHAIN_KEYS: readonly ChainKey[];
/** 业务链缺省值（仅用于展示；写操作必须由调用方显式指定链）。 */
declare const DEFAULT_CHAIN_KEY: ChainKey;
declare const CHAIN_ID_BY_KEY: Record<ChainKey, number>;
declare const KEY_BY_CHAIN_ID: Record<number, ChainKey>;

export { ALL_CHAIN_KEYS, CHAIN_DEFS, CHAIN_ID_BY_KEY, type ChainDef, type ChainKey, DEFAULT_CHAIN_KEY, KEY_BY_CHAIN_ID, PUBLIC_CHAIN_KEYS };
