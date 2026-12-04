// AUTO-GENERATED from gateway/src/shared/url-safety-core.ts — DO NOT EDIT.
// 重新生成：node scripts/sync-url-safety.mjs（漂移由 gateway/test/url-safety-vendor.test.ts 拦截）

// ---------------------------------------------------------------------------
// Actora — 出站 URL 安全规则（唯一权威实现 · 纯函数 · 无 IO）
// ---------------------------------------------------------------------------
// 本文件是「出站 URL 是否允许」的单一规则表，被三处使用：
//   · gateway/src/shared/url-safety.ts —— 服务端口径，额外做 DNS 解析（assertSafeUrl）
//   · sdk/src/internal/url-safety-core.ts  —— 生成副本（客户端 / 同构运行时，无 DNS）
//   · mcp/src/url-safety-core.ts           —— 生成副本（同上）
// 副本由 `node scripts/sync-url-safety.mjs` 生成；漂移由
// gateway/test/url-safety-vendor.test.ts 拦截，禁止手改副本。
//
// 规则（默认全拒绝，显式 opt-in 才放行）：
//   · 仅 http/https；默认只允许 https
//   · 拒绝 URL 内嵌凭证（user:pass@）
//   · 拒绝回环 / 私网 / link-local / CGNAT / 组播保留段
//   · IPv6 仅 2000::/3 视为公网；NAT64 / 6to4 按内嵌 IPv4 分级，其余未识别段 fail-closed
//   · 拒绝云元数据地址（169.254.169.254 / fd00:ec2::254 / metadata.google.internal）
//     —— 元数据地址永不因 allowPrivateNetwork 放行
// ---------------------------------------------------------------------------

export const URL_SAFETY_MAX_LENGTH = 2048

export type UrlSafetyCode =
  | 'empty'
  | 'too_long'
  | 'invalid_url'
  | 'protocol'
  | 'credentials'
  | 'loopback'
  | 'private_host'
  | 'metadata'
  // 仅服务端实现（gateway assertSafeUrl）使用：DNS 解析失败 / 无记录
  | 'dns_failed'
  // 仅 safeFetch 使用：重定向链异常 / 超过跳数上限
  | 'redirect'

export type IpKind = 'public' | 'loopback' | 'private' | 'metadata'

export interface UrlSafetyOptions {
  /** 允许 http://（默认 false；loopback / 私网放行时自动允许 http） */
  allowHttp?: boolean
  /** 允许回环地址（127.0.0.0/8、::1、localhost），默认 false */
  allowLoopback?: boolean
  /** 允许私网 / link-local / CGNAT 等非公网段（默认 false；元数据地址仍拒绝） */
  allowPrivateNetwork?: boolean
}

export type UrlInspection =
  | { ok: true; url: URL; host: string; isIpLiteral: boolean; ipKind: IpKind }
  | { ok: false; code: UrlSafetyCode; message: string }

export class UrlSafetyError extends Error {
  readonly code: UrlSafetyCode

  constructor(code: UrlSafetyCode, message: string) {
    super(message)
    this.name = 'UrlSafetyError'
    this.code = code
  }
}

const BLOCKED_SUFFIXES = ['.localhost', '.local', '.internal', '.lan', '.home.arpa']

const METADATA_HOSTS = new Set(['metadata.google.internal', 'metadata', 'instance-data'])

function isIpv4(host: string): boolean {
  return /^\d{1,3}(\.\d{1,3}){3}$/.test(host)
}

function classifyIpv4(ip: string): IpKind {
  const parts = ip.split('.').map(Number)
  if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
    return 'private'
  }
  const a = parts[0] ?? 0
  const b = parts[1] ?? 0
  if (ip === '169.254.169.254') return 'metadata'
  if (a === 127) return 'loopback'
  if (a === 0 || a === 10) return 'private'
  if (a === 169 && b === 254) return 'private' // link-local
  if (a === 172 && b >= 16 && b <= 31) return 'private'
  if (a === 192 && b === 168) return 'private'
  if (a === 100 && b >= 64 && b <= 127) return 'private' // CGNAT
  if (a === 198 && (b === 18 || b === 19)) return 'private' // benchmarking
  if (a >= 224) return 'private' // multicast / reserved / broadcast
  return 'public'
}

/** 归一化 IP 字面量（去掉方括号、小写），非 IP 返回 null。 */
export function normalizeIpLiteral(host: string): string | null {
  const value = host.trim().toLowerCase().replace(/^\[|\]$/g, '')
  return isIpv4(value) || value.includes(':') ? value : null
}

function classifyEmbeddedIpv4(hiHex: string | undefined, loHex: string | undefined): IpKind {
  const hi = parseInt(hiHex ?? '', 16)
  const lo = parseInt(loHex ?? '', 16)
  if (!Number.isFinite(hi) || !Number.isFinite(lo)) return 'private'
  return classifyIpv4(`${hi >> 8}.${hi & 0xff}.${lo >> 8}.${lo & 0xff}`)
}

/** 对 IP 字面量分级；无法识别时按 private 处理（fail-closed）。 */
export function classifyIp(ip: string): IpKind {
  const value = ip.trim().toLowerCase().replace(/^\[|\]$/g, '')
  if (isIpv4(value)) return classifyIpv4(value)
  if (!value.includes(':')) return 'private'

  if (value === '169.254.169.254' || value === 'fd00:ec2::254') return 'metadata'
  if (value === '::1') return 'loopback'
  if (value === '::') return 'private'
  const mapped = /^::ffff:(\d{1,3}(?:\.\d{1,3}){3})$/.exec(value)
  if (mapped) return classifyIpv4(mapped[1] ?? '')
  const mappedHex = /^::ffff:([0-9a-f]{1,4}):([0-9a-f]{1,4})$/.exec(value)
  if (mappedHex) return classifyEmbeddedIpv4(mappedHex[1], mappedHex[2])
  if (/^f[cd][0-9a-f]{2}:/.test(value)) return 'private' // fc00::/7 unique local
  if (/^fe[89ab][0-9a-f]:/.test(value)) return 'private' // fe80::/10 link-local
  if (/^ff[0-9a-f]{2}:/.test(value)) return 'private' // multicast
  // NAT64 64:ff9b::/96：末 32 位内嵌 IPv4，按内嵌地址分级
  const nat64 = /^64:ff9b::([0-9a-f]{1,4}):([0-9a-f]{1,4})$/.exec(value)
  if (nat64) return classifyEmbeddedIpv4(nat64[1], nat64[2])
  // 6to4 2002::/16：第 2、3 组十六进制内嵌 IPv4
  const sixToFour = /^2002:([0-9a-f]{1,4}):([0-9a-f]{1,4})(?::|$)/.exec(value)
  if (sixToFour) return classifyEmbeddedIpv4(sixToFour[1], sixToFour[2])
  // Teredo / 文档保留段：fail-closed
  if (/^2001:0:/.test(value) || /^2001:db8:/.test(value)) return 'private'
  // 仅 2000::/3（全球单播）可视为公网；其余未识别 IPv6 一律 fail-closed
  if (/^[23][0-9a-f]{0,3}:/.test(value)) return 'public'
  return 'private'
}

export function isLoopbackHost(host: string): boolean {
  const value = host.trim().toLowerCase()
  if (value === 'localhost' || value.endsWith('.localhost')) return true
  return classifyIp(value) === 'loopback'
}

/**
 * 字面量校验：不解析 DNS，纯判断 URL 本身。
 * gateway 的 assertSafeUrl 会在此基础上追加 DNS 结果校验。
 */
export function inspectUrl(input: unknown, options: UrlSafetyOptions = {}): UrlInspection {
  const allowPrivate = options.allowPrivateNetwork === true
  const allowLoopback = allowPrivate || options.allowLoopback === true
  const allowHttp = allowPrivate || options.allowHttp === true

  const raw = typeof input === 'string' ? input.trim() : input instanceof URL ? input.toString() : ''
  if (!raw) return { ok: false, code: 'empty', message: 'URL 不能为空' }
  if (raw.length > URL_SAFETY_MAX_LENGTH) {
    return { ok: false, code: 'too_long', message: `URL 长度不能超过 ${URL_SAFETY_MAX_LENGTH}` }
  }

  let url: URL
  try {
    url = new URL(raw)
  } catch {
    return { ok: false, code: 'invalid_url', message: 'URL 不合法' }
  }

  if (url.protocol !== 'https:' && url.protocol !== 'http:') {
    return { ok: false, code: 'protocol', message: '仅允许 http(s) 出站 URL' }
  }
  if (url.username || url.password) {
    return { ok: false, code: 'credentials', message: 'URL 不允许内嵌凭证' }
  }

  const host = url.hostname.toLowerCase().replace(/^\[|\]$/g, '')
  if (!host) return { ok: false, code: 'invalid_url', message: 'URL 缺少主机名' }

  const ip = normalizeIpLiteral(host)
  const ipKind: IpKind = ip ? classifyIp(ip) : 'public'

  if (METADATA_HOSTS.has(host) || ipKind === 'metadata') {
    return { ok: false, code: 'metadata', message: 'URL 不允许指向云元数据地址' }
  }
  // 主机名形态的回环（localhost / *.localhost）同样要拦，不能只看 IP 字面量。
  if (isLoopbackHost(host) && !allowLoopback) {
    return { ok: false, code: 'loopback', message: 'URL 不允许指向回环地址' }
  }
  if (BLOCKED_SUFFIXES.some((suffix) => host.endsWith(suffix))) {
    return { ok: false, code: 'private_host', message: 'URL 不允许指向内网主机名' }
  }
  if (ipKind === 'private' && !allowPrivate) {
    return { ok: false, code: 'private_host', message: 'URL 不允许指向私网地址' }
  }

  if (url.protocol === 'http:' && !allowHttp) {
    const localOk = allowLoopback && (ipKind === 'loopback' || isLoopbackHost(host))
    if (!localOk) {
      return { ok: false, code: 'protocol', message: 'URL 必须使用 https://' }
    }
  }

  return { ok: true, url, host, isIpLiteral: ip !== null, ipKind }
}
