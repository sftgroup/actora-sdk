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

// src/conversation/index.ts
var conversation_exports = {};
__export(conversation_exports, {
  A2A_STATUS: () => A2A_STATUS,
  ConversationClient: () => ConversationClient,
  ConversationRequestError: () => ConversationRequestError,
  ConversationTaskError: () => ConversationTaskError
});
module.exports = __toCommonJS(conversation_exports);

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

// src/conversation/client.ts
var ConversationTaskError = class extends Error {
  status;
  code;
  constructor(status, message, code) {
    super(message);
    this.name = "ConversationTaskError";
    this.status = status;
    this.code = code;
  }
};
var ConversationRequestError = class extends Error {
  constructor(message, status, code, approvalId, refId, payment) {
    super(message);
    this.status = status;
    this.code = code;
    this.approvalId = approvalId;
    this.refId = refId;
    this.payment = payment;
    this.name = "ConversationRequestError";
  }
  status;
  code;
  approvalId;
  refId;
  payment;
};
var A2A_STATUS = {
  PROCESSING: 1,
  DONE: 2,
  ERROR: 3,
  AWAITING_PAYMENT: 4
};
var ConversationClient = class {
  constructor(config) {
    this.config = config;
    this.baseUrl = config.gatewayUrl.replace(/\/$/, "");
  }
  config;
  baseUrl;
  /** Common auth/tenant headers for all Gateway API calls. */
  _headers() {
    const headers = {
      "Content-Type": "application/json"
    };
    if (this.config.apiKey) headers["X-Api-Key"] = this.config.apiKey;
    if (this.config.accessToken) headers["Authorization"] = `Bearer ${this.config.accessToken}`;
    if (!this.config.apiKey && !this.config.accessToken) {
      throw new Error("ConversationClient requires either apiKey or accessToken");
    }
    if (this.config.endUserId) headers["X-End-User-Id"] = this.config.endUserId;
    if (this.config.llmApiKey) headers["X-Llm-Api-Key"] = this.config.llmApiKey;
    if (this.config.llmEndpoint) headers["X-Llm-Endpoint"] = this.config.llmEndpoint;
    if (this.config.llmModel) headers["X-Llm-Model"] = this.config.llmModel;
    return headers;
  }
  /**
   * Stream an agent conversation (SSE). Yields parsed events.
   * @param opts.signal external AbortSignal — aborts the stream (e.g. user "stop")
   */
  async *stream(params, opts) {
    const headers = this._headers();
    if (params.endUserId) headers["X-End-User-Id"] = params.endUserId;
    if (params.idempotencyKey) headers["X-Idempotency-Key"] = params.idempotencyKey;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), this.config.timeoutMs ?? 12e4);
    const onExternalAbort = () => controller.abort();
    opts?.signal?.addEventListener("abort", onExternalAbort, { once: true });
    try {
      const payload = { ...params };
      delete payload.idempotencyKey;
      const res = await safeFetch(`${this.baseUrl}/api/v1/agent/runs`, {
        method: "POST",
        headers,
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      if (!res.ok) {
        let body = {};
        try {
          body = await res.json();
        } catch {
        }
        throw new ConversationRequestError(
          `Conversation request failed (HTTP ${res.status}) ${body?.error ?? ""}`.trim(),
          res.status,
          body?.code,
          body?.approvalId,
          body?.refId,
          body?.payment
        );
      }
      if (!res.body) {
        throw new Error("Conversation stream unavailable");
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const chunks = buffer.split("\n\n");
        buffer = chunks.pop() ?? "";
        for (const chunk of chunks) {
          for (const line of chunk.split("\n")) {
            if (!line.startsWith("data: ")) continue;
            try {
              const event = JSON.parse(line.slice(6));
              yield event;
              if (event.type === "error") {
                throw new Error(event.error || "Conversation error");
              }
            } catch (err) {
              if (err instanceof SyntaxError) continue;
              throw err;
            }
          }
        }
      }
    } finally {
      clearTimeout(timeout);
      opts?.signal?.removeEventListener("abort", onExternalAbort);
    }
  }
  /**
   * Run a conversation and collect the full result.
   */
  async chat(params) {
    const result = { text: "", toolCalls: [] };
    for await (const event of this.stream(params)) {
      switch (event.type) {
        case "text":
          result.text += event.content ?? "";
          break;
        case "tool_call":
          result.toolCalls.push({ name: event.toolName ?? "", arguments: event.toolArgs ?? {} });
          break;
        case "tool_result": {
          const last = result.toolCalls[result.toolCalls.length - 1];
          if (last) {
            last.result = event.toolResult;
          }
          break;
        }
        case "clarification":
          result.clarification = event.question ?? "";
          break;
        case "done":
          result.usage = event.usage;
          result.iterations = event.iterations;
          break;
      }
    }
    return result;
  }
  // ── Sessions & Tasks (parallel runs) ────────────────────────────────────
  /**
   * Query the integrator's capability flags (P9). When `parallelTasks` is false,
   * `createTask` will be rejected with HTTP 403 `PARALLEL_TASKS_DISABLED` —
   * callers should degrade to single-turn `chat()` in that case.
   */
  async getCapabilities() {
    const res = await safeFetch(`${this.baseUrl}/api/v1/tenant/me`, { headers: this._headers() });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new ConversationTaskError(res.status, body?.error || `Capability lookup failed (HTTP ${res.status})`);
    }
    return {
      parallelTasks: body?.capabilities?.parallel_tasks ?? true,
      parallelTasksOverride: body?.capabilities?.parallel_tasks_override ?? null
    };
  }
  /**
   * Create a session (dialog container that owns many tasks). Idempotent.
   */
  async createSession(params) {
    const res = await safeFetch(`${this.baseUrl}/api/v1/sessions`, {
      method: "POST",
      headers: this._headers(),
      body: JSON.stringify(params)
    });
    if (!res.ok) {
      throw new ConversationTaskError(res.status, `Session creation failed (HTTP ${res.status})`);
    }
    return res.json();
  }
  /**
   * Create a task — returns immediately with the task row (`status: queued`);
   * execution happens in the background. Throws `ConversationTaskError` with
   * `code === 'PARALLEL_TASKS_DISABLED'` (HTTP 403) when the tenant/plan is
   * configured to disallow multi-task / sub-agent.
   */
  async createTask(params) {
    const headers = this._headers();
    if (params.endUserId) headers["X-End-User-Id"] = params.endUserId;
    const res = await safeFetch(`${this.baseUrl}/api/v1/sessions/${params.sessionId}/tasks`, {
      method: "POST",
      headers,
      body: JSON.stringify(params)
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new ConversationTaskError(
        res.status,
        body?.error || `Task creation failed (HTTP ${res.status})`,
        body?.code
      );
    }
    return body;
  }
  /** Fetch a single task by id. */
  async getTask(taskId) {
    const res = await safeFetch(`${this.baseUrl}/api/v1/tasks/${taskId}`, { headers: this._headers() });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new ConversationTaskError(res.status, body?.error || `Task lookup failed (HTTP ${res.status})`, body?.code);
    }
    return body;
  }
  /** List tasks of a session. */
  async listTasks(sessionId) {
    const res = await safeFetch(`${this.baseUrl}/api/v1/sessions/${sessionId}/tasks`, { headers: this._headers() });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new ConversationTaskError(res.status, body?.error || `Task list failed (HTTP ${res.status})`, body?.code);
    }
    return body.tasks ?? [];
  }
  /** Cancel a task (queued → cancelled directly, running → aborted). */
  async cancelTask(taskId) {
    const res = await safeFetch(`${this.baseUrl}/api/v1/tasks/${taskId}`, {
      method: "DELETE",
      headers: this._headers()
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new ConversationTaskError(res.status, body?.error || `Task cancel failed (HTTP ${res.status})`, body?.code);
    }
    return body;
  }
  // ── A2A delegated tasks ─────────────────────────────────────────────────
  /** Fetch an A2A delegated-task result row (`a2a_task_results`). */
  async getA2ATaskResult(taskId) {
    const res = await safeFetch(`${this.baseUrl}/api/v1/a2a/task-result/${taskId}`, { headers: this._headers() });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new ConversationTaskError(
        res.status,
        body?.error || `A2A task result lookup failed (HTTP ${res.status})`,
        body?.code
      );
    }
    return body;
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  A2A_STATUS,
  ConversationClient,
  ConversationRequestError,
  ConversationTaskError
});
//# sourceMappingURL=index.js.map