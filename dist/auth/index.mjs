// src/auth/message.ts
var AUTH_MESSAGE_VERSION = 2;
var AUTH_VERSION_HEADER = "X-Auth-Version";
var SIWE_VERSION = "1";
var SIWE_STATEMENT = "Sign in to Actora. This request will not trigger a blockchain transaction or cost any gas.";
var LEGACY_AUTH_PREFIX = "actora:auth:";
var SIWE_MAX_CLOCK_SKEW_MS = 5 * 60 * 1e3;
function buildSiweMessage(params) {
  const { domain, address, uri, nonce, issuedAt } = params;
  return [
    `${domain} wants you to sign in with your Ethereum account:`,
    address,
    "",
    SIWE_STATEMENT,
    "",
    `URI: ${uri}`,
    `Version: ${SIWE_VERSION}`,
    `Nonce: ${nonce}`,
    `Issued At: ${issuedAt}`
  ].join("\n");
}
var ADDRESS_RE = /^0x[0-9a-fA-F]{40}$/;
var HEADER_RE = /^(.+) wants you to sign in with your Ethereum account:$/;
var FIELD_RE = /^(URI|Version|Nonce|Issued At): (.+)$/;
function parseSiweMessage(message) {
  const lines = message.split("\n");
  const header = HEADER_RE.exec(lines[0]?.trim() ?? "");
  const address = lines[1]?.trim() ?? "";
  if (!header || !ADDRESS_RE.test(address)) return null;
  const fields = {};
  for (const line of lines.slice(2)) {
    const match = FIELD_RE.exec(line.trim());
    if (match) fields[match[1]] = match[2];
  }
  const uri = fields.URI;
  const version = fields.Version;
  const nonce = fields.Nonce;
  const issuedAt = fields["Issued At"];
  if (!uri || !version || !nonce || !issuedAt) return null;
  if (!Number.isFinite(Date.parse(issuedAt))) return null;
  return {
    domain: header[1],
    address,
    uri,
    version,
    nonce,
    issuedAt,
    statement: lines[3]?.trim() ?? ""
  };
}
function buildLegacyAuthMessage(timestampSec, nonce) {
  return `${LEGACY_AUTH_PREFIX}${timestampSec}:${nonce}`;
}
function isLegacyAuthMessage(message) {
  return message.startsWith(LEGACY_AUTH_PREFIX) && !message.includes("\n");
}
function validateSiweMessage(message, opts = {}) {
  const parsed = parseSiweMessage(message);
  if (!parsed) return "Malformed sign-in message";
  if (parsed.version !== SIWE_VERSION) return "Unsupported sign-in message version";
  const allowed = opts.allowedDomains ?? [];
  if (allowed.length > 0 && !allowed.includes(parsed.domain)) {
    return "Sign-in domain not allowed";
  }
  let uriHost;
  try {
    uriHost = new URL(parsed.uri).host;
  } catch {
    return "Malformed sign-in URI";
  }
  if (uriHost !== parsed.domain) return "Sign-in URI does not match domain";
  const maxSkew = opts.maxSkewMs ?? SIWE_MAX_CLOCK_SKEW_MS;
  const issuedAt = Date.parse(parsed.issuedAt);
  if (Math.abs((opts.now ?? Date.now()) - issuedAt) > maxSkew) {
    return "Sign-in message expired";
  }
  return null;
}
export {
  AUTH_MESSAGE_VERSION,
  AUTH_VERSION_HEADER,
  LEGACY_AUTH_PREFIX,
  SIWE_MAX_CLOCK_SKEW_MS,
  SIWE_STATEMENT,
  SIWE_VERSION,
  buildLegacyAuthMessage,
  buildSiweMessage,
  isLegacyAuthMessage,
  parseSiweMessage,
  validateSiweMessage
};
//# sourceMappingURL=index.mjs.map