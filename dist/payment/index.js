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

// src/payment/index.ts
var payment_exports = {};
__export(payment_exports, {
  A2AClient: () => A2AClient,
  PAYMENT_VERSION: () => PAYMENT_VERSION,
  PaymentsClient: () => import_payments3.PaymentsClient,
  SubscriptionPayments: () => SubscriptionPayments,
  TenantPlanPayments: () => TenantPlanPayments,
  X402Client: () => import_payments3.X402Client
});
module.exports = __toCommonJS(payment_exports);

// src/payment/payments.ts
var import_payments = require("@keelcodes/payments");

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

// src/payment/payments.ts
var PERIODS = ["day", "week", "month", "year"];
var SubscriptionPayments = class {
  constructor(config) {
    this.config = config;
    this.client = config.gatewayUrl ? new import_payments.PaymentsClient({ baseUrl: config.gatewayUrl, accessToken: config.accessToken }) : null;
  }
  config;
  client;
  // ── Public API ──────────────────────────────────────────────────────────
  /** Pay for (or renew) a subscription using the chosen rail. */
  async pay(input) {
    switch (input.method) {
      case "chain":
        return this._payChain(input);
      case "x402":
        return this._payX402(input);
      default:
        throw new Error(
          'unsupported payment method: use "chain" or "x402"; fiat subscriptions use the publisher payment link'
        );
    }
  }
  /**
   * Unified access check across all rails (chain OR x402 / publisher fiat) via
   * the unified /api/v1/payments/access endpoint.
   */
  async hasAccess(agentId, subscriber) {
    if (!this.client) {
      throw new Error("hasAccess() requires a gatewayUrl");
    }
    const res = await this.client.access(subscriber, agentId, this.config.chain ?? "bsc");
    return res.active === true;
  }
  /**
   * x402 protocol discovery (price / pay-to wallet / network).
   * @param agentId 传入时返回**该 agent 的收款地址**（`agents.payout_address`），
   *   让自动付款直接付给开发者；未配置该地址时网关回 409 PAYOUT_NOT_CONFIGURED。
   */
  async fetchX402Info(agentId) {
    if (!this.client) {
      throw new Error("fetchX402Info() requires a gatewayUrl");
    }
    if (agentId === void 0) {
      const info2 = await this.client.info();
      return {
        enabled: Boolean(info2.x402?.enabled),
        priceWei: info2.x402?.priceWei ?? "0",
        payTo: info2.x402?.payTo ?? "",
        network: info2.x402?.network ?? "",
        chain: info2.x402?.chain ?? this.config.chain ?? "bsc"
      };
    }
    const info = await this._fetchJson(`/api/v1/x402/info?agentId=${encodeURIComponent(String(agentId))}`);
    return {
      enabled: Boolean(info.enabled),
      priceWei: info.priceWei ?? "0",
      payTo: info.payTo ?? "",
      network: info.network ?? "",
      chain: info.chain ?? this.config.chain ?? "bsc"
    };
  }
  // ── Rails ───────────────────────────────────────────────────────────────
  async _payChain(input) {
    const sm = this.config.subscriptionManager;
    if (!sm) throw new Error('method "chain" requires a SubscriptionManager in the config');
    const result = await sm.subscribe(input.planId, {
      valueWei: input.valueWei,
      approveTokenFirst: input.approveTokenFirst
    });
    return { method: "chain", subscriptionId: result.subscriptionId, txHash: result.txHash };
  }
  async _payX402(input) {
    if (!this.client) throw new Error('method "x402" requires a gatewayUrl');
    if (!input.subscriber) throw new Error('method "x402" requires a subscriber address');
    if (!PERIODS.includes(input.period ?? "month")) {
      throw new Error("period must be one of: day | week | month | year");
    }
    let txHash = input.txHash;
    if (!txHash) {
      txHash = await this._autoFundX402(input);
    }
    const data = await this._fetchJson("/api/v1/payments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        method: "x402",
        subscriber: input.subscriber,
        agentId: input.agentId,
        planId: input.planId,
        period: input.period ?? "month",
        txHash,
        chain: this.config.chain ?? "bsc"
      })
    });
    return {
      method: "x402",
      subscriptionId: data.subscriptionId,
      txHash,
      creditedWei: data.creditedWei
    };
  }
  /** Send the on-chain native transfer to the platform wallet (x402 rail). */
  async _autoFundX402(input) {
    const { walletClient, subscriptionManager } = this.config;
    if (!walletClient || !subscriptionManager) {
      throw new Error("x402 automatic payment needs a txHash, or a walletClient + subscriptionManager in the config");
    }
    const info = await this.fetchX402Info(input.agentId);
    if (!info.payTo) {
      throw new Error(`x402 payment target unavailable for agent ${input.agentId} (payout_address not configured)`);
    }
    if (!info.enabled) {
      throw new Error("x402 is not enabled on the Gateway (X402_ENABLED missing)");
    }
    const priceWei = BigInt(info.priceWei || "0");
    const amount = input.priceWei !== void 0 ? input.priceWei > priceWei ? input.priceWei : priceWei : (async () => {
      const plan = await subscriptionManager.getPlan(input.planId);
      return plan.price > priceWei ? plan.price : priceWei;
    })();
    const resolvedAmount = typeof amount === "bigint" ? amount : await amount;
    let account = walletClient.account?.address;
    if (!account) {
      const [addr] = await walletClient.getAddresses();
      account = addr;
    }
    if (!account) throw new Error("Wallet not connected for x402 payment");
    const hash = await walletClient.sendTransaction({
      to: info.payTo,
      value: resolvedAmount,
      chain: void 0,
      account
    });
    return hash;
  }
  // ── HTTP helpers ────────────────────────────────────────────────────────
  async _fetchJson(path, init) {
    const base = (this.config.gatewayUrl ?? "").replace(/\/$/, "");
    const headers = { ...init?.headers };
    if (this.config.accessToken) headers.Authorization = `Bearer ${this.config.accessToken}`;
    const resp = await safeFetch(`${base}${path}`, { ...init, headers });
    if (!resp.ok) {
      let message = `Gateway request failed (${resp.status}): ${path}`;
      try {
        const body = await resp.json();
        if (body.error) message = body.error;
      } catch {
      }
      throw new Error(message);
    }
    return await resp.json();
  }
};

// src/payment/tenant-plan.ts
var TenantPlanPayments = class {
  constructor(config) {
    this.config = config;
  }
  config;
  /** Buy a platform subscription tier on the chosen rail. */
  async buy(input) {
    if (!input.txHash && input.method !== "fiat") {
      throw new Error("txHash is required for the chain / x402 rails");
    }
    const body = {
      method: input.method,
      purpose: "tenant-plan",
      tenantPlanId: input.tenantPlanId,
      subscriber: input.subscriber,
      chain: this.config.chain ?? "bsc",
      txHash: input.txHash,
      successUrl: input.successUrl,
      cancelUrl: input.cancelUrl
    };
    const data = await this._fetchJson("/api/v1/payments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    if (input.method === "fiat") {
      if (!data.sessionUrl) throw new Error("Fiat checkout returned no redirect URL");
      return { method: "fiat", sessionUrl: data.sessionUrl, sessionId: data.sessionId, redirect: true };
    }
    return {
      method: input.method,
      tenantId: String(data.tenantId ?? ""),
      planId: String(data.planId ?? ""),
      planSlug: String(data.planSlug ?? ""),
      quotaDaily: String(data.quotaDaily ?? "0"),
      txHash: String(input.txHash ?? "")
    };
  }
  // ── HTTP helpers ────────────────────────────────────────────────────────
  async _fetchJson(path, init) {
    const base = (this.config.gatewayUrl ?? "").replace(/\/$/, "");
    const headers = { ...init?.headers };
    if (this.config.accessToken) headers.Authorization = `Bearer ${this.config.accessToken}`;
    const resp = await safeFetch(`${base}${path}`, { ...init, headers });
    if (!resp.ok) {
      let message = `Gateway request failed (${resp.status}): ${path}`;
      try {
        const body = await resp.json();
        if (body.error) message = body.error;
      } catch {
      }
      throw new Error(message);
    }
    return await resp.json();
  }
};

// src/payment/index.ts
var import_payments3 = require("@keelcodes/payments");

// src/payment/a2a-client.ts
async function request(baseUrl, path, init, accessToken) {
  const base = baseUrl.replace(/\/$/, "");
  const headers = {
    ...init?.headers ?? {}
  };
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
  const resp = await safeFetch(`${base}${path}`, { ...init, headers });
  if (!resp.ok) {
    let message = `Payments request failed (${resp.status}): ${path}`;
    try {
      const body = await resp.json();
      if (body.error) message = body.error;
    } catch {
    }
    throw new Error(message);
  }
  return resp.json();
}
var A2AClient = class {
  constructor(opts) {
    this.opts = opts;
  }
  opts;
  /** Phase 1: create a payment intent. */
  async create(input) {
    return request(
      this.opts.baseUrl,
      "/api/v1/payments/a2a",
      { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(input) },
      this.opts.accessToken
    );
  }
  /** Phase 2: verify the payer's on-chain payment tx (receipt only). */
  async settle(input) {
    return request(
      this.opts.baseUrl,
      "/api/v1/payments/a2a/settle",
      { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(input) },
      this.opts.accessToken
    );
  }
};

// src/payment/index.ts
var PAYMENT_VERSION = "0.3.1";
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  A2AClient,
  PAYMENT_VERSION,
  PaymentsClient,
  SubscriptionPayments,
  TenantPlanPayments,
  X402Client
});
//# sourceMappingURL=index.js.map