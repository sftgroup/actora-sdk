"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/llm/index.ts
var llm_exports = {};
__export(llm_exports, {
  GatewayProvider: () => GatewayProvider,
  OpenAIProvider: () => OpenAIProvider,
  createLLMProvider: () => createLLMProvider
});
module.exports = __toCommonJS(llm_exports);

// src/internal/url-safety-core.ts
var URL_SAFETY_MAX_LENGTH = 2048;
var UrlSafetyError = class extends Error {
  code;
  constructor(code, message) {
    super(message);
    this.name = "UrlSafetyError";
    this.code = code;
  }
};
var BLOCKED_SUFFIXES = [".localhost", ".local", ".internal", ".lan", ".home.arpa"];
var METADATA_HOSTS = /* @__PURE__ */ new Set(["metadata.google.internal", "metadata", "instance-data"]);
function isIpv4(host) {
  return /^\d{1,3}(\.\d{1,3}){3}$/.test(host);
}
function classifyIpv4(ip) {
  const parts = ip.split(".").map(Number);
  if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
    return "private";
  }
  const a = parts[0] ?? 0;
  const b = parts[1] ?? 0;
  if (ip === "169.254.169.254") return "metadata";
  if (a === 127) return "loopback";
  if (a === 0 || a === 10) return "private";
  if (a === 169 && b === 254) return "private";
  if (a === 172 && b >= 16 && b <= 31) return "private";
  if (a === 192 && b === 168) return "private";
  if (a === 100 && b >= 64 && b <= 127) return "private";
  if (a === 198 && (b === 18 || b === 19)) return "private";
  if (a >= 224) return "private";
  return "public";
}
function normalizeIpLiteral(host) {
  const value = host.trim().toLowerCase().replace(/^\[|\]$/g, "");
  return isIpv4(value) || value.includes(":") ? value : null;
}
function classifyEmbeddedIpv4(hiHex, loHex) {
  const hi = parseInt(hiHex ?? "", 16);
  const lo = parseInt(loHex ?? "", 16);
  if (!Number.isFinite(hi) || !Number.isFinite(lo)) return "private";
  return classifyIpv4(`${hi >> 8}.${hi & 255}.${lo >> 8}.${lo & 255}`);
}
function classifyIp(ip) {
  const value = ip.trim().toLowerCase().replace(/^\[|\]$/g, "");
  if (isIpv4(value)) return classifyIpv4(value);
  if (!value.includes(":")) return "private";
  if (value === "169.254.169.254" || value === "fd00:ec2::254") return "metadata";
  if (value === "::1") return "loopback";
  if (value === "::") return "private";
  const mapped = /^::ffff:(\d{1,3}(?:\.\d{1,3}){3})$/.exec(value);
  if (mapped) return classifyIpv4(mapped[1] ?? "");
  const mappedHex = /^::ffff:([0-9a-f]{1,4}):([0-9a-f]{1,4})$/.exec(value);
  if (mappedHex) return classifyEmbeddedIpv4(mappedHex[1], mappedHex[2]);
  if (/^f[cd][0-9a-f]{2}:/.test(value)) return "private";
  if (/^fe[89ab][0-9a-f]:/.test(value)) return "private";
  if (/^ff[0-9a-f]{2}:/.test(value)) return "private";
  const nat64 = /^64:ff9b::([0-9a-f]{1,4}):([0-9a-f]{1,4})$/.exec(value);
  if (nat64) return classifyEmbeddedIpv4(nat64[1], nat64[2]);
  const sixToFour = /^2002:([0-9a-f]{1,4}):([0-9a-f]{1,4})(?::|$)/.exec(value);
  if (sixToFour) return classifyEmbeddedIpv4(sixToFour[1], sixToFour[2]);
  if (/^2001:0:/.test(value) || /^2001:db8:/.test(value)) return "private";
  if (/^[23][0-9a-f]{0,3}:/.test(value)) return "public";
  return "private";
}
function isLoopbackHost(host) {
  const value = host.trim().toLowerCase();
  if (value === "localhost" || value.endsWith(".localhost")) return true;
  return classifyIp(value) === "loopback";
}
function inspectUrl(input, options = {}) {
  const allowPrivate = options.allowPrivateNetwork === true;
  const allowLoopback = allowPrivate || options.allowLoopback === true;
  const allowHttp = allowPrivate || options.allowHttp === true;
  const raw = typeof input === "string" ? input.trim() : input instanceof URL ? input.toString() : "";
  if (!raw) return { ok: false, code: "empty", message: "URL \u4E0D\u80FD\u4E3A\u7A7A" };
  if (raw.length > URL_SAFETY_MAX_LENGTH) {
    return { ok: false, code: "too_long", message: `URL \u957F\u5EA6\u4E0D\u80FD\u8D85\u8FC7 ${URL_SAFETY_MAX_LENGTH}` };
  }
  let url;
  try {
    url = new URL(raw);
  } catch {
    return { ok: false, code: "invalid_url", message: "URL \u4E0D\u5408\u6CD5" };
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    return { ok: false, code: "protocol", message: "\u4EC5\u5141\u8BB8 http(s) \u51FA\u7AD9 URL" };
  }
  if (url.username || url.password) {
    return { ok: false, code: "credentials", message: "URL \u4E0D\u5141\u8BB8\u5185\u5D4C\u51ED\u8BC1" };
  }
  const host = url.hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (!host) return { ok: false, code: "invalid_url", message: "URL \u7F3A\u5C11\u4E3B\u673A\u540D" };
  const ip = normalizeIpLiteral(host);
  const ipKind = ip ? classifyIp(ip) : "public";
  if (METADATA_HOSTS.has(host) || ipKind === "metadata") {
    return { ok: false, code: "metadata", message: "URL \u4E0D\u5141\u8BB8\u6307\u5411\u4E91\u5143\u6570\u636E\u5730\u5740" };
  }
  if (isLoopbackHost(host) && !allowLoopback) {
    return { ok: false, code: "loopback", message: "URL \u4E0D\u5141\u8BB8\u6307\u5411\u56DE\u73AF\u5730\u5740" };
  }
  if (BLOCKED_SUFFIXES.some((suffix) => host.endsWith(suffix))) {
    return { ok: false, code: "private_host", message: "URL \u4E0D\u5141\u8BB8\u6307\u5411\u5185\u7F51\u4E3B\u673A\u540D" };
  }
  if (ipKind === "private" && !allowPrivate) {
    return { ok: false, code: "private_host", message: "URL \u4E0D\u5141\u8BB8\u6307\u5411\u79C1\u7F51\u5730\u5740" };
  }
  if (url.protocol === "http:" && !allowHttp) {
    const localOk = allowLoopback && (ipKind === "loopback" || isLoopbackHost(host));
    if (!localOk) {
      return { ok: false, code: "protocol", message: "URL \u5FC5\u987B\u4F7F\u7528 https://" };
    }
  }
  return { ok: true, url, host, isIpLiteral: ip !== null, ipKind };
}

// src/internal/url-safety.ts
var DEFAULT_POLICY = {
  allowHttp: false,
  allowLoopback: false,
  allowPrivateNetwork: false
};
var policy = { ...DEFAULT_POLICY };
function assertSafeUrl(input, options = {}) {
  const inspection = inspectUrl(input, {
    allowHttp: options.allowHttp ?? policy.allowHttp,
    allowLoopback: options.allowLoopback ?? policy.allowLoopback,
    allowPrivateNetwork: options.allowPrivateNetwork ?? policy.allowPrivateNetwork
  });
  if (!inspection.ok) throw new UrlSafetyError(inspection.code, inspection.message);
  return inspection.url;
}

// src/internal/safe-fetch.ts
var MAX_REDIRECTS = 5;
var REDIRECT_STATUSES = /* @__PURE__ */ new Set([301, 302, 303, 307, 308]);
async function safeFetch(input, init, options) {
  let target = assertSafeUrl(input, options);
  for (let hop = 0; ; hop++) {
    const res = await fetch(target.href, { ...init, redirect: "manual" });
    if (!REDIRECT_STATUSES.has(res.status)) return res;
    const location = res.headers.get("location");
    if (!location) return res;
    if (hop >= MAX_REDIRECTS) {
      throw new UrlSafetyError("redirect", `\u91CD\u5B9A\u5411\u6B21\u6570\u8D85\u8FC7\u4E0A\u9650 ${MAX_REDIRECTS}`);
    }
    let next;
    try {
      next = new URL(location, target);
    } catch {
      throw new UrlSafetyError("redirect", "\u91CD\u5B9A\u5411\u76EE\u6807 URL \u4E0D\u5408\u6CD5");
    }
    target = assertSafeUrl(next, options);
  }
}

// src/llm/openai-provider.ts
var DEFAULT_ENDPOINT = "https://api.openai.com/v1";
var OpenAIProvider = class {
  config;
  /** Model the provider is configured with (used by AgentLoop when no explicit ctx.model) */
  get model() {
    return this.config.model;
  }
  constructor(config) {
    this.config = {
      endpoint: config.endpoint ?? DEFAULT_ENDPOINT,
      model: config.model,
      apiKey: config.apiKey,
      temperature: config.temperature ?? 0.7,
      maxTokens: config.maxTokens ?? 4096,
      timeoutMs: config.timeoutMs ?? 6e4
    };
  }
  async *chatStream(request, signal) {
    const endpoint = `${this.config.endpoint}/chat/completions`;
    const body = JSON.stringify({
      model: request.model || this.config.model,
      messages: request.messages,
      tools: request.tools,
      temperature: request.temperature ?? this.config.temperature,
      max_tokens: request.maxTokens ?? this.config.maxTokens,
      stream: true,
      stream_options: { include_usage: true }
    });
    let response;
    try {
      response = await safeFetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${this.config.apiKey}`
        },
        body,
        signal
      });
    } catch (err) {
      if (err.name === "AbortError") {
        yield { type: "error", error: new Error("Request aborted") };
      } else {
        yield { type: "error", error: err instanceof Error ? err : new Error(String(err)) };
      }
      return;
    }
    if (!response.ok) {
      let errorText = "";
      try {
        errorText = await response.text();
      } catch {
      }
      yield { type: "error", error: new Error(`HTTP ${response.status}: ${errorText}`) };
      return;
    }
    const reader = response.body?.getReader();
    if (!reader) {
      yield { type: "error", error: new Error("No response body") };
      return;
    }
    const decoder = new TextDecoder();
    let buffer = "";
    const callIdsByIndex = /* @__PURE__ */ new Map();
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed || !trimmed.startsWith("data:")) continue;
          const dataStr = trimmed.slice(5).trim();
          if (dataStr === "[DONE]") {
            continue;
          }
          let data;
          try {
            data = JSON.parse(dataStr);
          } catch {
            continue;
          }
          if (data.usage) {
            yield {
              type: "done",
              usage: {
                promptTokens: data.usage.prompt_tokens,
                completionTokens: data.usage.completion_tokens,
                totalTokens: data.usage.total_tokens
              }
            };
            continue;
          }
          const choice = data.choices?.[0];
          if (!choice) continue;
          if (choice.delta?.content) {
            yield { type: "text_delta", content: choice.delta.content };
          }
          if (choice.delta?.tool_calls) {
            for (const tc of choice.delta.tool_calls) {
              if (tc.id) callIdsByIndex.set(tc.index, tc.id);
              if (tc.id && tc.function?.name) {
                yield { type: "tool_call_start", callId: tc.id, name: tc.function.name };
              }
              if (tc.function?.arguments) {
                yield {
                  type: "tool_call_delta",
                  callId: tc.id ?? callIdsByIndex.get(tc.index) ?? `call_${tc.index}`,
                  arguments: tc.function.arguments
                };
              }
            }
          }
          if (choice.finish_reason === "stop" && !data.usage) {
            yield {
              type: "done",
              usage: { promptTokens: 0, completionTokens: 0, totalTokens: 0 }
            };
          }
        }
      }
    } catch (err) {
      if (err.name !== "AbortError") {
        yield { type: "error", error: err instanceof Error ? err : new Error(String(err)) };
      }
    } finally {
      reader.releaseLock();
    }
  }
};

// src/llm/gateway-provider.ts
var GatewayProvider = class {
  config;
  /** Model the provider is configured with (used by AgentLoop when no explicit ctx.model) */
  get model() {
    return this.config.model;
  }
  constructor(config) {
    this.config = {
      gatewayUrl: config.gatewayUrl.replace(/\/$/, ""),
      accessToken: config.accessToken,
      keySource: config.keySource ?? "platform",
      model: config.model,
      tenantKeyId: config.tenantKeyId,
      temperature: config.temperature ?? 0.7,
      maxTokens: config.maxTokens ?? 4096,
      timeoutMs: config.timeoutMs ?? 12e4
    };
  }
  async *chatStream(request, signal) {
    const endpoint = `${this.config.gatewayUrl}/api/v1/chat/completions`;
    const body = {
      model: request.model || this.config.model || "gpt-4o",
      messages: request.messages,
      stream: true,
      key_source: this.config.keySource
    };
    if (request.tools && request.tools.length > 0) body.tools = request.tools;
    if (request.temperature !== void 0) body.temperature = request.temperature;
    if (request.maxTokens !== void 0) body.max_tokens = request.maxTokens;
    if (this.config.tenantKeyId) body.tenant_key_id = this.config.tenantKeyId;
    let response;
    try {
      response = await safeFetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${this.config.accessToken}`
        },
        body: JSON.stringify(body),
        signal
      });
    } catch (err) {
      if (err.name === "AbortError") {
        yield { type: "error", error: new Error("Request aborted") };
      } else {
        yield { type: "error", error: err instanceof Error ? err : new Error(String(err)) };
      }
      return;
    }
    if (!response.ok) {
      let errorMsg = `Gateway HTTP ${response.status}`;
      try {
        const errBody = await response.json();
        errorMsg = errBody.error || errBody.message || errorMsg;
      } catch {
      }
      yield { type: "error", error: new Error(errorMsg) };
      return;
    }
    const reader = response.body?.getReader();
    if (!reader) {
      yield { type: "error", error: new Error("No response body from gateway") };
      return;
    }
    const decoder = new TextDecoder();
    let buffer = "";
    const callIdsByIndex = /* @__PURE__ */ new Map();
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed || !trimmed.startsWith("data:")) continue;
          const dataStr = trimmed.slice(5).trim();
          if (dataStr === "[DONE]") continue;
          let data;
          try {
            data = JSON.parse(dataStr);
          } catch {
            continue;
          }
          if (data.error) {
            yield { type: "error", error: new Error(data.error.message) };
            return;
          }
          if (data.usage) {
            yield {
              type: "done",
              usage: {
                promptTokens: data.usage.prompt_tokens,
                completionTokens: data.usage.completion_tokens,
                totalTokens: data.usage.total_tokens
              }
            };
            continue;
          }
          const choice = data.choices?.[0];
          if (!choice) continue;
          if (choice.delta?.content) {
            yield { type: "text_delta", content: choice.delta.content };
          }
          if (choice.delta?.tool_calls) {
            for (const tc of choice.delta.tool_calls) {
              if (tc.id) callIdsByIndex.set(tc.index, tc.id);
              if (tc.id && tc.function?.name) {
                yield { type: "tool_call_start", callId: tc.id, name: tc.function.name };
              }
              if (tc.function?.arguments) {
                yield {
                  type: "tool_call_delta",
                  callId: tc.id ?? callIdsByIndex.get(tc.index) ?? `call_${tc.index}`,
                  arguments: tc.function.arguments
                };
              }
            }
          }
          if (choice.finish_reason === "stop" && !data.usage) {
            yield {
              type: "done",
              usage: { promptTokens: 0, completionTokens: 0, totalTokens: 0 }
            };
          }
        }
      }
    } catch (err) {
      if (err.name !== "AbortError") {
        yield { type: "error", error: err instanceof Error ? err : new Error(String(err)) };
      }
    } finally {
      reader.releaseLock();
    }
  }
};

// src/llm/factory.ts
function createLLMProvider(config) {
  switch (config.type) {
    case "gateway":
      if (!config.gatewayUrl || !config.accessToken) {
        throw new Error("GatewayProvider requires gatewayUrl and accessToken");
      }
      return new GatewayProvider({
        gatewayUrl: config.gatewayUrl,
        accessToken: config.accessToken,
        model: config.model,
        keySource: config.keySource,
        tenantKeyId: config.tenantKeyId,
        temperature: config.temperature,
        maxTokens: config.maxTokens,
        timeoutMs: config.timeoutMs
      });
    case "openai":
      if (!config.apiKey) {
        throw new Error("OpenAIProvider requires apiKey");
      }
      return new OpenAIProvider({
        apiKey: config.apiKey,
        endpoint: config.endpoint,
        model: config.model ?? "gpt-4o",
        temperature: config.temperature,
        maxTokens: config.maxTokens,
        timeoutMs: config.timeoutMs
      });
    case "direct":
      if (!config.apiKey) {
        throw new Error("Direct provider requires apiKey");
      }
      return new OpenAIProvider({
        apiKey: config.apiKey,
        endpoint: config.endpoint,
        model: config.model ?? "gpt-4o",
        temperature: config.temperature,
        maxTokens: config.maxTokens,
        timeoutMs: config.timeoutMs
      });
    default:
      throw new Error(`Unknown provider type: ${config.type}`);
  }
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  GatewayProvider,
  OpenAIProvider,
  createLLMProvider
});
//# sourceMappingURL=index.js.map