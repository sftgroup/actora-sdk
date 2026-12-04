// ---------------------------------------------------------------------------
// @actora/sdk — 出站 URL 安全校验（同构 · 同步 · 无 DNS）
// ---------------------------------------------------------------------------
// 规则表与 gateway/src/shared/url-safety-core.ts 同源（生成副本见
// ./url-safety-core.ts，由 scripts/sync-url-safety.mjs 同步，禁止手改）。
//
// 与 gateway 的 assertSafeUrl 的唯一差异：SDK 可能跑在浏览器 / Edge，
// 不能用 node:dns，因此只做字面量校验；服务端 gateway 版本会额外解析 DNS
// 并校验解析结果，防止「域名指向内网」。
//
// 默认全拒绝（https-only、禁回环、禁私网）；确有需要（如自托管 / 本地开发）
// 可通过下方全局策略或单次调用 options 显式放行。
// ---------------------------------------------------------------------------

import { inspectUrl, UrlSafetyError, type UrlSafetyOptions } from './url-safety-core'

export { UrlSafetyError } from './url-safety-core'
export type { UrlSafetyCode, UrlSafetyOptions } from './url-safety-core'

const DEFAULT_POLICY: Required<UrlSafetyOptions> = {
  allowHttp: false,
  allowLoopback: false,
  allowPrivateNetwork: false,
}

let policy: Required<UrlSafetyOptions> = { ...DEFAULT_POLICY }

/** 全局放行策略（进程内生效）。默认全拒绝；只应显式用于自托管 / 本地开发。 */
export function setUrlSafetyPolicy(next: UrlSafetyOptions = {}): void {
  policy = { ...policy, ...next }
}

/** 读取当前全局策略（返回副本，避免外部篡改）。 */
export function getUrlSafetyPolicy(): Required<UrlSafetyOptions> {
  return { ...policy }
}

/** 恢复默认全拒绝策略（测试或临时放行后复位用）。 */
export function resetUrlSafetyPolicy(): void {
  policy = { ...DEFAULT_POLICY }
}

/**
 * 校验收站 URL；不通过抛 `UrlSafetyError`（带 `code`）。
 *
 * 单次调用传入的 options 覆盖全局策略；未传的字段沿用全局策略。
 * 通过返回规范化后的 URL。
 */
export function assertSafeUrl(input: unknown, options: UrlSafetyOptions = {}): URL {
  const inspection = inspectUrl(input, {
    allowHttp: options.allowHttp ?? policy.allowHttp,
    allowLoopback: options.allowLoopback ?? policy.allowLoopback,
    allowPrivateNetwork: options.allowPrivateNetwork ?? policy.allowPrivateNetwork,
  })
  if (!inspection.ok) throw new UrlSafetyError(inspection.code, inspection.message)
  return inspection.url
}
