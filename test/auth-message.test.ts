// ---------------------------------------------------------------------------
// Actora SDK — 登录消息（SIWE-lite）单测
// ---------------------------------------------------------------------------
import { describe, it, expect } from 'vitest'
import {
  AUTH_MESSAGE_VERSION,
  buildLegacyAuthMessage,
  buildSiweMessage,
  isLegacyAuthMessage,
  parseSiweMessage,
  validateSiweMessage,
} from '../src/auth/message'

const ADDRESS = '0x1111111111111111111111111111111111111111'
const ISSUED_AT = '2026-11-14T08:30:00.000Z'
const PARAMS = {
  domain: 'app.actora.ai',
  address: ADDRESS,
  uri: 'https://app.actora.ai',
  nonce: 'a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6',
  issuedAt: ISSUED_AT,
}

describe('buildSiweMessage', () => {
  it('生成 EIP-4361 兼容的固定字段顺序，且不含 Chain ID', () => {
    const message = buildSiweMessage(PARAMS)
    expect(message).toBe([
      'app.actora.ai wants you to sign in with your Ethereum account:',
      ADDRESS,
      '',
      'Sign in to Actora. This request will not trigger a blockchain transaction or cost any gas.',
      '',
      'URI: https://app.actora.ai',
      'Version: 1',
      `Nonce: ${PARAMS.nonce}`,
      `Issued At: ${ISSUED_AT}`,
    ].join('\n'))
    expect(message).not.toContain('Chain ID')
  })
})

describe('parseSiweMessage', () => {
  it('往返解析出全部字段', () => {
    const parsed = parseSiweMessage(buildSiweMessage(PARAMS))
    expect(parsed).toMatchObject({
      domain: PARAMS.domain,
      address: ADDRESS,
      uri: PARAMS.uri,
      version: '1',
      nonce: PARAMS.nonce,
      issuedAt: ISSUED_AT,
    })
  })

  it('旧格式 / 缺字段 / 非法地址 → null', () => {
    expect(parseSiweMessage(buildLegacyAuthMessage(1700000000, 'n1'))).toBeNull()
    expect(parseSiweMessage('')).toBeNull()
    expect(parseSiweMessage(buildSiweMessage({ ...PARAMS, address: '0x1234' }))).toBeNull()
    expect(parseSiweMessage(buildSiweMessage({ ...PARAMS, nonce: '' }))).toBeNull()
  })
})

describe('validateSiweMessage', () => {
  const now = Date.parse(ISSUED_AT)
  const message = buildSiweMessage(PARAMS)

  it('域白名单 / 同源 / 时效均通过', () => {
    expect(validateSiweMessage(message, { allowedDomains: ['app.actora.ai'], now })).toBeNull()
  })

  it('域不在白名单 → 拒绝', () => {
    expect(validateSiweMessage(message, { allowedDomains: ['evil.example'], now }))
      .toBe('Sign-in domain not allowed')
  })

  it('URI 主机与 domain 不一致 → 拒绝', () => {
    const spoofed = buildSiweMessage({ ...PARAMS, uri: 'https://evil.example' })
    expect(validateSiweMessage(spoofed, { now })).toBe('Sign-in URI does not match domain')
  })

  it('超过 ±5 分钟 → 过期', () => {
    expect(validateSiweMessage(message, { now: now + 5 * 60 * 1000 + 1 }))
      .toBe('Sign-in message expired')
  })
})

describe('旧格式兼容', () => {
  it('构造 / 识别 legacy 挑战消息', () => {
    const legacy = buildLegacyAuthMessage(1700000000, 'n1')
    expect(legacy).toBe('actora:auth:1700000000:n1')
    expect(isLegacyAuthMessage(legacy)).toBe(true)
    expect(isLegacyAuthMessage(buildSiweMessage(PARAMS))).toBe(false)
  })

  it('协议版本常量可用于 X-Auth-Version 头', () => {
    expect(String(AUTH_MESSAGE_VERSION)).toBe('2')
  })
})
