/** 协议版本（客户端在请求头 X-Auth-Version 中携带）。 */
declare const AUTH_MESSAGE_VERSION = 2;
/** 承载协议版本的请求头名。 */
declare const AUTH_VERSION_HEADER = "X-Auth-Version";
/** SIWE-lite 的 Version 字段（当前固定 1）。 */
declare const SIWE_VERSION = "1";
/** 登录用途声明（EIP-4361 statement）。 */
declare const SIWE_STATEMENT = "Sign in to Actora. This request will not trigger a blockchain transaction or cost any gas.";
/** 旧格式前缀：`actora:auth:<timestamp>:<nonce>`。 */
declare const LEGACY_AUTH_PREFIX = "actora:auth:";
/** Issued At 允许的时钟偏移（毫秒）。 */
declare const SIWE_MAX_CLOCK_SKEW_MS: number;
interface SiweMessageParams {
    /** 站点主机（含端口），例如 `app.actora.ai` / `localhost:3000` */
    domain: string;
    /** 已完成 checksum/小写归一化的钱包地址 */
    address: string;
    /** 完整来源（协议 + 主机），例如 `https://app.actora.ai` */
    uri: string;
    nonce: string;
    /** ISO-8601，例如 `2026-11-14T08:30:00.000Z` */
    issuedAt: string;
}
interface ParsedSiweMessage extends SiweMessageParams {
    statement: string;
    version: string;
}
/** 构造 SIWE-lite 登录消息（签名原文）。 */
declare function buildSiweMessage(params: SiweMessageParams): string;
/** 解析 SIWE-lite 消息；不是该格式（或字段缺失/非法）时返回 null。 */
declare function parseSiweMessage(message: string): ParsedSiweMessage | null;
/** 构造旧格式挑战消息（兼容期）。 */
declare function buildLegacyAuthMessage(timestampSec: number, nonce: string): string;
/** 是否为旧格式挑战消息。 */
declare function isLegacyAuthMessage(message: string): boolean;
/**
 * 校验 SIWE-lite 消息的域 / 来源 / 时效：
 * - `allowedDomains` 为空表示未配置（开发环境），跳过域白名单；
 * - URI 的主机必须与 domain 一致；
 * - Issued At 必须在 ±5 分钟内。
 * 返回 null 表示通过，否则返回可直接回给客户端的错误文案。
 */
declare function validateSiweMessage(message: string, opts?: {
    allowedDomains?: readonly string[];
    maxSkewMs?: number;
    now?: number;
}): string | null;

export { AUTH_MESSAGE_VERSION, AUTH_VERSION_HEADER, LEGACY_AUTH_PREFIX, type ParsedSiweMessage, SIWE_MAX_CLOCK_SKEW_MS, SIWE_STATEMENT, SIWE_VERSION, type SiweMessageParams, buildLegacyAuthMessage, buildSiweMessage, isLegacyAuthMessage, parseSiweMessage, validateSiweMessage };
