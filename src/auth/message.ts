// ---------------------------------------------------------------------------
// Actora — 登录消息（SIWE-lite，EIP-4361 兼容子集）
// ---------------------------------------------------------------------------
// 前端 / 网关 / 移动端共用同一套消息构造与解析，避免三份实现漂移。
// 消息不含 Chain ID（切链不触发重登），字段固定为：
//   <domain> wants you to sign in with your Ethereum account:
//   <address>
//
//   <statement>
//
//   URI: <origin>
//   Version: 1
//   Nonce: <nonce>
//   Issued At: <ISO-8601>
// 兼容期同时保留旧格式 `actora:auth:<timestamp>:<nonce>`。
// ---------------------------------------------------------------------------

/** 协议版本（客户端在请求头 X-Auth-Version 中携带）。 */
export const AUTH_MESSAGE_VERSION = 2
/** 承载协议版本的请求头名。 */
export const AUTH_VERSION_HEADER = 'X-Auth-Version'
/** SIWE-lite 的 Version 字段（当前固定 1）。 */
export const SIWE_VERSION = '1'
/** 登录用途声明（EIP-4361 statement）。 */
export const SIWE_STATEMENT = 'Sign in to Actora. This request will not trigger a blockchain transaction or cost any gas.'
/** 旧格式前缀：`actora:auth:<timestamp>:<nonce>`。 */
export const LEGACY_AUTH_PREFIX = 'actora:auth:'
/** Issued At 允许的时钟偏移（毫秒）。 */
export const SIWE_MAX_CLOCK_SKEW_MS = 5 * 60 * 1000

export interface SiweMessageParams {
  /** 站点主机（含端口），例如 `app.actora.ai` / `localhost:3000` */
  domain: string
  /** 已完成 checksum/小写归一化的钱包地址 */
  address: string
  /** 完整来源（协议 + 主机），例如 `https://app.actora.ai` */
  uri: string
  nonce: string
  /** ISO-8601，例如 `2026-11-14T08:30:00.000Z` */
  issuedAt: string
}

export interface ParsedSiweMessage extends SiweMessageParams {
  statement: string
  version: string
}

/** 构造 SIWE-lite 登录消息（签名原文）。 */
export function buildSiweMessage(params: SiweMessageParams): string {
  const { domain, address, uri, nonce, issuedAt } = params
  return [
    `${domain} wants you to sign in with your Ethereum account:`,
    address,
    '',
    SIWE_STATEMENT,
    '',
    `URI: ${uri}`,
    `Version: ${SIWE_VERSION}`,
    `Nonce: ${nonce}`,
    `Issued At: ${issuedAt}`,
  ].join('\n')
}

const ADDRESS_RE = /^0x[0-9a-fA-F]{40}$/
const HEADER_RE = /^(.+) wants you to sign in with your Ethereum account:$/
const FIELD_RE = /^(URI|Version|Nonce|Issued At): (.+)$/

/** 解析 SIWE-lite 消息；不是该格式（或字段缺失/非法）时返回 null。 */
export function parseSiweMessage(message: string): ParsedSiweMessage | null {
  const lines = message.split('\n')
  const header = HEADER_RE.exec(lines[0]?.trim() ?? '')
  const address = lines[1]?.trim() ?? ''
  if (!header || !ADDRESS_RE.test(address)) return null

  const fields: Partial<Record<'URI' | 'Version' | 'Nonce' | 'Issued At', string>> = {}
  for (const line of lines.slice(2)) {
    const match = FIELD_RE.exec(line.trim())
    if (match) fields[match[1] as keyof typeof fields] = match[2]!
  }

  const uri = fields.URI
  const version = fields.Version
  const nonce = fields.Nonce
  const issuedAt = fields['Issued At']
  if (!uri || !version || !nonce || !issuedAt) return null
  if (!Number.isFinite(Date.parse(issuedAt))) return null

  return {
    domain: header[1]!,
    address,
    uri,
    version,
    nonce,
    issuedAt,
    statement: lines[3]?.trim() ?? '',
  }
}

/** 构造旧格式挑战消息（兼容期）。 */
export function buildLegacyAuthMessage(timestampSec: number, nonce: string): string {
  return `${LEGACY_AUTH_PREFIX}${timestampSec}:${nonce}`
}

/** 是否为旧格式挑战消息。 */
export function isLegacyAuthMessage(message: string): boolean {
  return message.startsWith(LEGACY_AUTH_PREFIX) && !message.includes('\n')
}

/**
 * 校验 SIWE-lite 消息的域 / 来源 / 时效：
 * - `allowedDomains` 为空表示未配置（开发环境），跳过域白名单；
 * - URI 的主机必须与 domain 一致；
 * - Issued At 必须在 ±5 分钟内。
 * 返回 null 表示通过，否则返回可直接回给客户端的错误文案。
 */
export function validateSiweMessage(
  message: string,
  opts: { allowedDomains?: readonly string[]; maxSkewMs?: number; now?: number } = {},
): string | null {
  const parsed = parseSiweMessage(message)
  if (!parsed) return 'Malformed sign-in message'
  if (parsed.version !== SIWE_VERSION) return 'Unsupported sign-in message version'

  const allowed = opts.allowedDomains ?? []
  if (allowed.length > 0 && !allowed.includes(parsed.domain)) {
    return 'Sign-in domain not allowed'
  }

  let uriHost: string
  try {
    uriHost = new URL(parsed.uri).host
  } catch {
    return 'Malformed sign-in URI'
  }
  if (uriHost !== parsed.domain) return 'Sign-in URI does not match domain'

  const maxSkew = opts.maxSkewMs ?? SIWE_MAX_CLOCK_SKEW_MS
  const issuedAt = Date.parse(parsed.issuedAt)
  if (Math.abs((opts.now ?? Date.now()) - issuedAt) > maxSkew) {
    return 'Sign-in message expired'
  }
  return null
}
