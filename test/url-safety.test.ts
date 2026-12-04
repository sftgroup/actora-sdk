// ---------------------------------------------------------------------------
// SDK 出站 URL 安全校验（issue #182 · 阶段1 SSRF 止血）
// ---------------------------------------------------------------------------
// 覆盖：
//   · 共享夹具（内网 / 环回 / 元数据 / 凭证 / 协议 / 非法）
//   · safeFetch：校验失败时不发起 fetch
//   · OpenAIProvider：用户可控 endpoint 走 assertSafeUrl（禁止绕过）
//   · actora_ipfs_get_url：用户传入的 gateway 同样被校验
//   · 全局策略默认全拒绝，显式放行才可用
// ---------------------------------------------------------------------------

import { afterEach, describe, expect, it, vi } from 'vitest'
import cases from '../../scripts/fixtures/url-safety-cases.json'
import {
  assertSafeUrl,
  getUrlSafetyPolicy,
  resetUrlSafetyPolicy,
  setUrlSafetyPolicy,
  UrlSafetyError,
} from '../src/internal/url-safety'
import { safeFetch } from '../src/internal/safe-fetch'
import { OpenAIProvider } from '../src/llm/openai-provider'
import { executePlatformTool } from '../src/agent-loop/platform-tools/executor'

afterEach(() => {
  resetUrlSafetyPolicy()
  vi.unstubAllGlobals()
})

function codeOf(fn: () => unknown): string {
  try {
    fn()
  } catch (err) {
    expect(err).toBeInstanceOf(UrlSafetyError)
    return (err as UrlSafetyError).code
  }
  throw new Error('expected UrlSafetyError, but call succeeded')
}

describe('assertSafeUrl（SDK 同构 · 同步）', () => {
  it('拒绝内网 / 环回 / 元数据 / 凭证 / 非法协议', () => {
    for (const { url, code } of cases.blocked) {
      expect(codeOf(() => assertSafeUrl(url)), url).toBe(code)
    }
  })

  it('允许公网 https 地址', () => {
    for (const url of cases.allowed) {
      expect(assertSafeUrl(url)).toBeInstanceOf(URL)
    }
  })

  it('显式放行私网时可访问内网（含 loopback / http）', () => {
    for (const url of cases.allowedWithPrivateNetwork) {
      expect(assertSafeUrl(url, { allowPrivateNetwork: true })).toBeInstanceOf(URL)
    }
  })

  it('元数据地址永不因放行私网而通过', () => {
    for (const { url, code } of cases.neverAllowed) {
      expect(codeOf(() => assertSafeUrl(url, { allowPrivateNetwork: true }))).toBe(code)
    }
  })

  it('默认策略全拒绝；全局放行后复位生效', () => {
    expect(getUrlSafetyPolicy()).toEqual({ allowHttp: false, allowLoopback: false, allowPrivateNetwork: false })
    setUrlSafetyPolicy({ allowPrivateNetwork: true })
    expect(assertSafeUrl('http://localhost:11434/v1')).toBeInstanceOf(URL)
    resetUrlSafetyPolicy()
    expect(codeOf(() => assertSafeUrl('http://localhost:11434/v1'))).toBe('loopback')
  })
})

describe('safeFetch', () => {
  it('校验失败时不发起 fetch', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)

    await expect(safeFetch('http://169.254.169.254/latest/meta-data/')).rejects.toBeInstanceOf(UrlSafetyError)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('通过校验后正常发起 fetch', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response('ok', { status: 200 }))
    vi.stubGlobal('fetch', fetchMock)

    await safeFetch('https://gw.example.com/api/v1')
    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(String(fetchMock.mock.calls[0]![0])).toBe('https://gw.example.com/api/v1')
  })
})

describe('safeFetch — 重定向逐跳校验', () => {
  it('公网 302 到元数据地址被拒，且不跟随', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(null, { status: 302, headers: { location: 'http://169.254.169.254/latest/' } }),
    )
    vi.stubGlobal('fetch', fetchMock)

    await expect(safeFetch('https://gw.example.com/redirect')).rejects.toMatchObject({ code: 'metadata' })
    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(fetchMock.mock.calls[0]![1]).toMatchObject({ redirect: 'manual' })
  })

  it('相对 Location 在同域内逐跳跟随', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response(null, { status: 302, headers: { location: '/next' } }))
      .mockResolvedValueOnce(new Response('ok', { status: 200 }))
    vi.stubGlobal('fetch', fetchMock)

    const res = await safeFetch('https://gw.example.com/start')
    expect(res.status).toBe(200)
    expect(fetchMock).toHaveBeenCalledTimes(2)
    expect(String(fetchMock.mock.calls[1]![0])).toBe('https://gw.example.com/next')
  })

  it('重定向超过跳数上限抛 redirect', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(null, { status: 302, headers: { location: '/loop' } }),
    )
    vi.stubGlobal('fetch', fetchMock)

    await expect(safeFetch('https://gw.example.com/loop')).rejects.toMatchObject({ code: 'redirect' })
    expect(fetchMock).toHaveBeenCalledTimes(6)
  })
})

describe('用户可控出站 URL 一律走 assertSafeUrl', () => {
  const request = { model: 'gpt-4o', messages: [{ role: 'user', content: 'hi' }] } as never

  it('OpenAIProvider 拒绝元数据地址且不发起请求', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    const provider = new OpenAIProvider({ apiKey: 'k', model: 'gpt-4o', endpoint: 'http://169.254.169.254/v1' })

    const events = []
    for await (const event of provider.chatStream(request)) events.push(event)

    expect(fetchMock).not.toHaveBeenCalled()
    expect(events[0]).toMatchObject({ type: 'error' })
    expect((events[0] as { error?: unknown }).error).toBeInstanceOf(UrlSafetyError)
  })

  it('OpenAIProvider 允许公网 https endpoint', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response('data: [DONE]\n\n', { status: 200 }))
    vi.stubGlobal('fetch', fetchMock)
    const provider = new OpenAIProvider({ apiKey: 'k', model: 'gpt-4o', endpoint: 'https://api.openai.com/v1' })

    for await (const _event of provider.chatStream(request)) { /* drain */ }

    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(String(fetchMock.mock.calls[0]![0])).toBe('https://api.openai.com/v1/chat/completions')
  })

  it('actora_ipfs_get_url 拒绝内网 gateway', async () => {
    const result = await executePlatformTool(
      'actora_ipfs_get_url',
      { gateway: 'http://10.0.0.5', cid: 'bafybeigdyrzt' },
      {} as never,
    )
    expect(result).toMatchObject({ tool: 'actora_ipfs_get_url' })
    expect(String((result as { error?: string }).error)).toContain('私网')
  })
})
