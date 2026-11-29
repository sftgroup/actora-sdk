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
  validateSiweMessage,
} from './message'
export type { ParsedSiweMessage, SiweMessageParams } from './message'
