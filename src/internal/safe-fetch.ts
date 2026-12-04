// ---------------------------------------------------------------------------
// @actora/sdk — 出站 fetch 包装（SSRF 防护 · issue #182）
// ---------------------------------------------------------------------------
// SDK 内所有外部可控出站请求都必须走这里，禁止直接调用全局 fetch：
//   const res = await safeFetch(url, { method: 'POST', ... })
// 校验口径与 gateway/src/shared/url-safety.ts 的 assertSafeUrl 一致
// （规则表同源，SDK 侧无 DNS 解析）。
//
// 重定向：强制 redirect:'manual'，每一跳 Location 都重新走 assertSafeUrl，
// 防止公网 URL 302 到内网 / 元数据地址。
// ---------------------------------------------------------------------------

import { assertSafeUrl, UrlSafetyError, type UrlSafetyOptions } from './url-safety'

const MAX_REDIRECTS = 5
const REDIRECT_STATUSES = new Set([301, 302, 303, 307, 308])

/**
 * 先做 URL 安全校验，再发起 fetch（逐跳校验重定向）。
 *
 * 校验失败时以 rejected Promise 抛 `UrlSafetyError`（带 `code`），
 * 因此 fire-and-forget 场景仍可用 `.catch()` 兜底。
 */
export async function safeFetch(
  input: string | URL,
  init?: RequestInit,
  options?: UrlSafetyOptions,
): Promise<Response> {
  let target = assertSafeUrl(input, options)
  for (let hop = 0; ; hop++) {
    const res = await fetch(target.href, { ...init, redirect: 'manual' })
    if (!REDIRECT_STATUSES.has(res.status)) return res

    const location = res.headers.get('location')
    if (!location) return res
    if (hop >= MAX_REDIRECTS) {
      throw new UrlSafetyError('redirect', `重定向次数超过上限 ${MAX_REDIRECTS}`)
    }
    let next: URL
    try {
      next = new URL(location, target)
    } catch {
      throw new UrlSafetyError('redirect', '重定向目标 URL 不合法')
    }
    target = assertSafeUrl(next, options)
  }
}
