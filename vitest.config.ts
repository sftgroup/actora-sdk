// ---------------------------------------------------------------------------
// @actora/sdk — Vitest 配置（覆盖率门禁，issue #194a）
// ---------------------------------------------------------------------------
// 基线 2026-12-01（main b7d67472，含 #207 url-safety，vitest 2 + v8）：st 43.55 / br 72.68 / fn 64.38 / ln 43.55。
// 2026-12-04 vitest 2→4（ACTORA-SDK-105）：v8 provider 换用 AST-aware 重映射，同一份源码
// 报出的 branch/function 百分比明显下降（br 72.68→32.94、fn 64.38→40.61；st/ln 43.55→37.22/38.41），
// 属统计口径变化而非测试退化。故按新口径重设门禁：各维度取当前实测向下取整后再留约 1~2pt 余量。
// 说明：sdk 的 statements/lines 偏低主要来自大量链上 ABI 包装与类型导出文件；
// 提升重点在 core / auth / conversation 客户端分支覆盖。
// ---------------------------------------------------------------------------

import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text-summary', 'json-summary'],
      include: ['src/**/*.ts'],
      exclude: ['src/**/*.d.ts'],
      thresholds: {
        statements: 36,
        branches: 32,
        functions: 39,
        lines: 37,
      },
    },
  },
})
