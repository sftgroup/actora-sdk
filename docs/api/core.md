[**@actora/sdk**](index.md)

***

[@actora/sdk](index.md) / core

# core

## Enumerations

### ActoraErrorCode

#### Enumeration Members

##### AGENT\_NOT\_FOUND

> **AGENT\_NOT\_FOUND**: `"AGENT_NOT_FOUND"`

##### DECRYPTION\_FAILED

> **DECRYPTION\_FAILED**: `"DECRYPTION_FAILED"`

##### INVALID\_SCHEMA

> **INVALID\_SCHEMA**: `"INVALID_SCHEMA"`

##### IPFS\_FETCH\_FAILED

> **IPFS\_FETCH\_FAILED**: `"IPFS_FETCH_FAILED"`

##### NOT\_SUBSCRIBED

> **NOT\_SUBSCRIBED**: `"NOT_SUBSCRIBED"`

##### SUBSCRIPTION\_EXPIRED

> **SUBSCRIPTION\_EXPIRED**: `"SUBSCRIPTION_EXPIRED"`

##### TX\_FAILED

> **TX\_FAILED**: `"TX_FAILED"`

##### WALLET\_NOT\_CONNECTED

> **WALLET\_NOT\_CONNECTED**: `"WALLET_NOT_CONNECTED"`

## Classes

### ActoraError

#### Extends

- `Error`

#### Constructors

##### Constructor

> **new ActoraError**(`code`, `message`, `options?`): [`ActoraError`](#actoraerror)

###### Parameters

###### code

[`ActoraErrorCode`](#actoraerrorcode)

###### message

`string`

###### options?

###### cause?

`unknown`

###### Returns

[`ActoraError`](#actoraerror)

###### Overrides

`Error.constructor`

#### Properties

##### code

> **code**: [`ActoraErrorCode`](#actoraerrorcode)

##### paymentInfo?

> `optional` **paymentInfo?**: [`SubscriptionRequired`](#subscriptionrequired)

If NOT_SUBSCRIBED, carry enough info for wallet/X402 auto-payment

***

### PrfError

Typed error so callers can branch without string matching.

#### Extends

- `Error`

#### Constructors

##### Constructor

> **new PrfError**(`code`, `message`, `options?`): [`PrfError`](#prferror)

###### Parameters

###### code

[`PrfErrorCode`](#prferrorcode-1)

###### message

`string`

###### options?

###### cause?

`unknown`

###### Returns

[`PrfError`](#prferror)

###### Overrides

`Error.constructor`

#### Properties

##### code

> `readonly` **code**: [`PrfErrorCode`](#prferrorcode-1)

## Interfaces

### A2AAgentCard

#### Properties

##### agentId

> **agentId**: `number`

##### capabilities

> **capabilities**: `string`[]

##### endpoint

> **endpoint**: `string`

MCP endpoint URL for direct agent-to-agent communication

##### name

> **name**: `string`

##### publicKey

> **publicKey**: `string`

Public key for ECDSA authentication

##### supportedTasks

> **supportedTasks**: `string`[]

***

### A2ASkillExecution

A2A Skill Execution — delegate to another Actora Agent.

Example: A "trading" Agent has a skill:
  execution: { type: "a2a", targetAgentId: 42 }
→ When LLM calls this skill, AgentRunner loads Agent #42,
  decrypts its prompt+skills, and the sub-Agent runs in the
  same LLM conversation with its own system prompt.

#### Properties

##### promptOverride?

> `optional` **promptOverride?**: `string`

Optional: custom system prompt override for the sub-Agent

##### skillFilter?

> `optional` **skillFilter?**: `string`[]

Optional: restrict which of the target Agent's skills are exposed

##### targetAgentId

> **targetAgentId**: `number`

On-chain Agent ID to delegate to

##### type

> **type**: `"a2a"`

***

### A2ATask

#### Properties

##### completedAt?

> `optional` **completedAt?**: `number`

##### createdAt

> **createdAt**: `number`

##### creator

> **creator**: `string`

Agent that created the task

##### input

> **input**: `string`

JSON input payload

##### result?

> `optional` **result?**: `string`

##### status

> **status**: [`A2ATaskStatus`](#a2ataskstatus-1)

##### targetAgentId

> **targetAgentId**: `number`

Target agent to execute the task

##### taskId

> **taskId**: `number`

##### taskType

> **taskType**: `string`

Task type (must be in target's supportedTasks)

***

### ActoraConfig

#### Properties

##### chainId

> **chainId**: `number`

Chain ID (e.g. 11155111 for Sepolia)

##### contracts

> **contracts**: [`ActoraContracts`](#actoracontracts)

Contract addresses for the current chain

##### ipfsGateways

> **ipfsGateways**: `string`[]

IPFS gateway URLs (ordered by priority)

##### pinataJwt?

> `optional` **pinataJwt?**: `string`

##### pinningService?

> `optional` **pinningService?**: `"pinata"`

Default IPFS pinning service

##### rpcUrl?

> `optional` **rpcUrl?**: `string`

RPC endpoint override (uses viem's default if omitted)

***

### ActoraContracts

#### Properties

##### a2aProtocolRegistry

> **a2aProtocolRegistry**: `` `0x${string}` ``

##### configurationRegistry

> **configurationRegistry**: `` `0x${string}` ``

##### identityRegistry

> **identityRegistry**: `` `0x${string}` ``

##### reputationRegistry

> **reputationRegistry**: `` `0x${string}` ``

##### subscriptionManager

> **subscriptionManager**: `` `0x${string}` ``

***

### AgentPayload

The complete Agent definition.

- Fields above "--- private payload ---" are public (IPFS publicPayloadCid).
- Fields below are encrypted with AES-256-GCM and stored at encryptedPayloadCid.

#### Properties

##### authenticationMethod

> **authenticationMethod**: `"ecdsa"`

##### capabilities

> **capabilities**: `string`[]

##### category?

> `optional` **category?**: `"operations"` \| `"customer-service"` \| `"sales"` \| `"personal-assistant"` \| `"coding"` \| `"server-monitoring"` \| `"airdrop"` \| `"quant-trading"` \| `"data-analysis"` \| `"content"` \| `"security"` \| `"finance"` \| `"other"`

Application category / use case (see AGENT_CATEGORIES). Strongly
recommended — marketplace and app launchers filter on it. Agents
without a category are displayed under "other".

##### communicationProtocol

> **communicationProtocol**: `"mcp"` \| `"a2a"`

##### description

> **description**: `string`

##### image?

> `optional` **image?**: `string`

##### mcp

> **mcp**: [`McpConnection`](#mcpconnection)

##### name

> **name**: `string`

##### pricing

> **pricing**: [`AgentPricing`](#agentpricing)

##### prompt

> **prompt**: `string`

##### skills

> **skills**: [`SkillDef`](#skilldef)[]

##### supportedTasks

> **supportedTasks**: `string`[]

##### tags

> **tags**: `string`[]

##### version

> **version**: `string`

***

### AgentPricing

#### Properties

##### amount

> **amount**: `string`

Amount in native unit (e.g. "0.01" for 0.01 ETH)

##### currency

> **currency**: `string`

ERC20 token address, or empty for native currency

##### period?

> `optional` **period?**: `string`

Billing period for subscriptions (e.g. "month", "year", "day")

##### type

> **type**: [`PricingType`](#pricingtype-1)

***

### AgentReputation

#### Properties

##### agentId

> **agentId**: `number`

##### averageRating

> **averageRating**: `number`

##### reviews

> **reviews**: [`AgentReview`](#agentreview)[]

##### totalRatings

> **totalRatings**: `number`

***

### AgentReview

#### Properties

##### comment

> **comment**: `string`

##### rating

> **rating**: `number`

##### reviewer

> **reviewer**: `string`

##### timestamp

> **timestamp**: `number`

***

### AgentSearchQuery

#### Properties

##### capabilities?

> `optional` **capabilities?**: `string`[]

##### keyword?

> `optional` **keyword?**: `string`

##### maxPrice?

> `optional` **maxPrice?**: `string`

##### owner?

> `optional` **owner?**: `string`

##### page?

> `optional` **page?**: `number`

##### pageSize?

> `optional` **pageSize?**: `number`

##### pricingType?

> `optional` **pricingType?**: [`PricingType`](#pricingtype-1)

##### sortBy?

> `optional` **sortBy?**: `"latest"` \| `"reputation"` \| `"price_asc"` \| `"price_desc"`

##### tags?

> `optional` **tags?**: `string`[]

***

### AgentSearchResult

#### Properties

##### agents

> **agents**: [`RegisteredAgent`](#registeredagent)[]

##### page

> **page**: `number`

##### pageSize

> **pageSize**: `number`

##### total

> **total**: `number`

***

### AgentSubscription

#### Properties

##### agentId

> **agentId**: `number`

##### expiresAt

> **expiresAt**: `number`

##### period

> **period**: `string`

##### startedAt

> **startedAt**: `number`

##### status

> **status**: [`SubscriptionStatus`](#subscriptionstatus)

##### subscriber

> **subscriber**: `string`

##### subscriptionId

> **subscriptionId**: `number`

***

### CreatePrfCredentialOptions

#### Properties

##### displayName?

> `optional` **displayName?**: `string`

##### rpId?

> `optional` **rpId?**: `string`

RP ID; defaults to `location.hostname`. Must be the domain you will keep serving from.

##### rpName?

> `optional` **rpName?**: `string`

##### salt?

> `optional` **salt?**: `string`

PRF evaluation salt; defaults to the frozen `DEFAULT_PRF_SALT`.

##### userName?

> `optional` **userName?**: `string`

***

### DeriveKeyPairFromWalletArgs

#### Extends

- [`WalletKeyDerivationParams`](#walletkeyderivationparams)

#### Properties

##### address

> **address**: `string`

Signer address (any case) — bound into the HKDF info string.

##### assertDeterministic?

> `optional` **assertDeterministic?**: `boolean`

**Default `true`** (since 0.19.0) for the *signature* modes: sign twice and
require identical signatures. Catches non-deterministic (non-RFC-6979)
wallets, whose published agents could never be decrypted again — a *silent*
data-loss bug that only surfaces weeks later. Costs one extra prompt; pass
`false` to skip it (e.g. when the signer is already known to be
deterministic, or the flow must not prompt twice).

Ignored by v3: the PRF has no counter, so it is deterministic by
construction and re-probing would only cost another biometric prompt.

##### infoPrefix?

> `optional` **infoPrefix?**: `string`

HKDF info prefix; `/<lowercased address>` is appended. Defaults to the
prefix of the selected `mode` (`agent-payload-encryption/v1`, `/v2` or `/v3`).

###### Inherited from

[`WalletKeyDerivationParams`](#walletkeyderivationparams).[`infoPrefix`](#infoprefix-2)

##### maxAttempts?

> `optional` **maxAttempts?**: `number`

Max HKDF attempts when the candidate scalar is out of range (default 8).

###### Inherited from

[`WalletKeyDerivationParams`](#walletkeyderivationparams).[`maxAttempts`](#maxattempts-1)

##### message?

> `optional` **message?**: `string`

Frozen message to sign (v1 only). Defaults to `DEFAULT_DERIVATION_MESSAGE`.

###### Inherited from

[`WalletKeyDerivationParams`](#walletkeyderivationparams).[`message`](#message-3)

##### mode?

> `optional` **mode?**: [`DerivationMode`](#derivationmode)

Which signature the payload key is derived from. Defaults to
`'personal-sign-hkdf'` (v1) — omitting it keeps existing callers on the
frozen v1 path.

###### Inherited from

[`WalletKeyDerivationParams`](#walletkeyderivationparams).[`mode`](#mode-1)

##### salt?

> `optional` **salt?**: `string`

HKDF salt (domain separation). Defaults to `DEFAULT_DERIVATION_SALT`.

###### Inherited from

[`WalletKeyDerivationParams`](#walletkeyderivationparams).[`salt`](#salt-4)

##### selfCheck?

> `optional` **selfCheck?**: `boolean`

**Default `true`**: ECIES round-trip the derived pair (wrap + unwrap a
probe) before returning, so a public key whose private key cannot unwrap
the AES key fails here instead of after minting. Pure computation, no extra
prompt.

##### typedData?

> `optional` **typedData?**: [`Eip712DerivationOverrides`](#eip712derivationoverrides)

v2 only: typed-data field overrides. Ignored by v1.

#### Methods

##### getPrfOutput()?

> `optional` **getPrfOutput**(): `Promise`\<`string`\>

v3 secret provider (`mode: 'webauthn-prf-hkdf'`): returns the WebAuthn PRF
output as hex (32 bytes). Typically
`() => evaluatePrf({ credentialId, rpId }).then((r) => r.prfOutputHex)`.
Required by v3 — **there is deliberately no fallback to `signMessage`**.

###### Returns

`Promise`\<`string`\>

##### signMessage()

> **signMessage**(`message`): `Promise`\<`string`\>

v1 signer: wallet message signer (wagmi `signMessage` / viem `WalletClient.signMessage`).

###### Parameters

###### message

`string`

###### Returns

`Promise`\<`string`\>

##### signTypedData()?

> `optional` **signTypedData**(`typedData`): `Promise`\<`string`\>

v2 signer (`mode: 'eip712-hkdf'`): EIP-712 typed-data signer
(viem `WalletClient.signTypedData` / `eth_signTypedData_v4`). Required by v2.

###### Parameters

###### typedData

[`Eip712TypedData`](#eip712typeddata)

###### Returns

`Promise`\<`string`\>

***

### Eip712DerivationOverrides

Per-field overrides for the v2 typed data. Omitted fields use the defaults.

#### Properties

##### domain?

> `optional` **domain?**: `Record`\<`string`, `unknown`\>

##### message?

> `optional` **message?**: `Record`\<`string`, `unknown`\>

##### primaryType?

> `optional` **primaryType?**: `string`

##### types?

> `optional` **types?**: [`Eip712Types`](#eip712types)

***

### Eip712TypedData

#### Properties

##### domain

> **domain**: `Record`\<`string`, `unknown`\>

##### message

> **message**: `Record`\<`string`, `unknown`\>

##### primaryType

> **primaryType**: `string`

##### types

> **types**: [`Eip712Types`](#eip712types)

***

### Eip712TypeEntry

#### Properties

##### name

> **name**: `string`

##### type

> **type**: `string`

***

### EncryptedPayload

#### Properties

##### algorithm

> **algorithm**: `"AES-256-GCM"`

##### data

> **data**: `string`

base64(iv + ciphertext + authTag)

##### encrypted

> **encrypted**: `true`

***

### EvaluatePrfOptions

#### Properties

##### allowDiscoverable?

> `optional` **allowDiscoverable?**: `boolean`

Omit `allowCredentials` and let the browser pick a discoverable credential.

##### credentialId

> **credentialId**: `string`

Base64url credential ID from `createPrfCredential` (or the on-chain binding).

##### rpId?

> `optional` **rpId?**: `string`

RP ID; defaults to `location.hostname`. Must match the credential's.

##### salt?

> `optional` **salt?**: `string`

PRF evaluation salt; defaults to the frozen `DEFAULT_PRF_SALT`.

***

### JSONSchema

#### Properties

##### description?

> `optional` **description?**: `string`

##### enum?

> `optional` **enum?**: (`string` \| `number` \| `boolean` \| `null`)[]

##### items?

> `optional` **items?**: [`JSONSchema`](#jsonschema)

##### properties?

> `optional` **properties?**: `Record`\<`string`, [`JSONSchemaProperty`](#jsonschemaproperty)\>

##### required?

> `optional` **required?**: `string`[]

##### type

> **type**: `"string"` \| `"number"` \| `"boolean"` \| `"object"` \| `"array"` \| `"integer"` \| `"null"`

***

### JSONSchemaProperty

#### Properties

##### default?

> `optional` **default?**: `unknown`

##### description?

> `optional` **description?**: `string`

##### enum?

> `optional` **enum?**: (`string` \| `number` \| `boolean` \| `null`)[]

##### format?

> `optional` **format?**: `string`

##### items?

> `optional` **items?**: [`JSONSchema`](#jsonschema)

##### properties?

> `optional` **properties?**: `Record`\<`string`, [`JSONSchemaProperty`](#jsonschemaproperty)\>

##### required?

> `optional` **required?**: `string`[]

##### type?

> `optional` **type?**: `"string"` \| `"number"` \| `"boolean"` \| `"object"` \| `"array"` \| `"integer"` \| `"null"` \| (`"string"` \| `"number"` \| `"boolean"` \| `"object"` \| `"array"` \| `"integer"` \| `"null"`)[]

***

### McpConnection

#### Properties

##### authHeader?

> `optional` **authHeader?**: `string`

Optional: MCP server authentication header / key

##### toolFilter?

> `optional` **toolFilter?**: `string`[]

Optional: limit which tools the Agent exposes to users

##### type

> **type**: [`McpTransport`](#mcptransport)

Transport type

##### url?

> `optional` **url?**: `string`

MCP server URL (required for http/sse)

***

### OnChainAgentMetadata

#### Properties

##### attributes

> **attributes**: `object`

###### capabilities

> **capabilities**: `string`[]

###### category?

> `optional` **category?**: `string`

Application category / use case (AGENT_CATEGORIES value).

###### description

> **description**: `string`

###### eciesEncryptedKey

> **eciesEncryptedKey**: `string`

ECIES-encrypted AES key (secp256k1, hex string)

###### encryptedPayloadCid

> **encryptedPayloadCid**: `string`

CID of the AES-256-GCM encrypted payload on IPFS

###### mcpEndpoint

> **mcpEndpoint**: `string`

###### name

> **name**: `string`

###### pricingAmount

> **pricingAmount**: `string`

###### pricingType

> **pricingType**: [`PricingType`](#pricingtype-1)

###### publicPayloadCid

> **publicPayloadCid**: `string`

CID of the public metadata on IPFS

###### skills

> **skills**: `string`[]

###### tags

> **tags**: `string`[]

###### version

> **version**: `string`

##### tokenURI

> **tokenURI**: `string`

***

### PackResult

#### Properties

##### aesKeyHex

> **aesKeyHex**: `string`

Raw AES key (hex) — DO NOT share or upload this

##### eciesEncryptedKeyHex

> **eciesEncryptedKeyHex**: `string`

ECIES-encrypted AES key (hex), safe to store on-chain

##### encryptedCid

> **encryptedCid**: `string`

CID of AES-256-GCM encrypted payload on IPFS

##### publicCid

> **publicCid**: `string`

CID of public metadata on IPFS

***

### PayloadKeyCredential

#### Properties

##### address?

> `optional` **address?**: `string`

Publishing address (lowercased) — the same binding used by the HKDF info.

##### credentialId

> **credentialId**: `string`

Base64url credential ID (a public handle, not a secret).

##### infoPrefix?

> `optional` **infoPrefix?**: `string`

HKDF info prefix actually used (defaults to the v3 prefix).

##### prfSalt?

> `optional` **prfSalt?**: `string`

PRF evaluation salt. Defaults to `DEFAULT_PRF_SALT`.

##### rpId

> **rpId**: `string`

WebAuthn RP ID — the registrable domain the credential is bound to.

***

### PrfCapability

#### Properties

##### prf

> **prf**: `boolean` \| `"unknown"`

PRF support: only `true`/`false` when the browser can answer without a prompt.

##### source

> **source**: `"client-capabilities"` \| `"unavailable"`

Where `prf` came from.

##### userVerifyingPlatformAuthenticator

> **userVerifyingPlatformAuthenticator**: `boolean` \| `"unknown"`

Platform authenticator present (Touch ID / Windows Hello / Android).

##### webAuthn

> **webAuthn**: `boolean`

WebAuthn usable at all (secure context + API present).

***

### PrfCredential

#### Properties

##### credentialId

> **credentialId**: `string`

Base64url credential ID — persist this (see `PayloadKeyCredential`).

##### prfEnabled

> **prfEnabled**: `boolean`

`prf.enabled` reported by the authenticator at registration.

##### prfOutputHex

> **prfOutputHex**: `string` \| `null`

Present when the authenticator returned the PRF result during registration.

##### rpId

> **rpId**: `string`

##### salt

> **salt**: `string`

***

### PublishAgentConfig

#### Properties

##### aesKeyHex?

> `optional` **aesKeyHex?**: `string`

Optional AES key (auto-generated if not provided)

##### agent

> **agent**: [`AgentPayload`](#agentpayload)

Agent payload to publish

##### agentName?

> `optional` **agentName?**: `string`

Agent name for IPFS metadata

##### publicKey

> **publicKey**: `string`

Creator's secp256k1 public key (hex)

##### uploader

> **uploader**: [`IPFSUploader`](ipfs.md#ipfsuploader)

IPFS uploader instance with Pinata JWT configured

##### verifyWithPrivateKey?

> `optional` **verifyWithPrivateKey?**: `string`

Pre-publish self-check: the payload private key that will be used to
decrypt this agent. When provided, the ECIES-wrapped AES key is unwrapped
with it before anything is uploaded, and a mismatch aborts with an error.

This is the cheapest way to catch a wrong key or a derivation-`mode`
mismatch **before minting** — `tokenURI` is immutable, so an agent minted
with the wrong key can never be decrypted. Recommended whenever the private
key is available at publish time (e.g. straight from
`deriveKeyPairFromWallet()`).

***

### PublishAgentResult

#### Properties

##### aesKeyHex

> **aesKeyHex**: `string`

AES encryption key (hex)

##### eciesEncryptedKeyHex

> **eciesEncryptedKeyHex**: `string`

ECIES-encrypted AES key for on-chain storage

##### encryptedCid

> **encryptedCid**: `string`

CID of the encrypted private payload on IPFS

##### encryptedUrl

> **encryptedUrl**: `string`

Public IPFS gateway URL to the encrypted payload

##### pack

> **pack**: [`PackResult`](#packresult)

Full PackResult (compatible with existing code)

##### publicCid

> **publicCid**: `string`

CID of the public metadata on IPFS

##### publicUrl

> **publicUrl**: `string`

Public IPFS gateway URL to the public metadata

##### uploads

> **uploads**: `object`

Raw IPFS upload results

###### encrypted

> **encrypted**: [`IPFSUploadResult`](ipfs.md#ipfsuploadresult)

###### public

> **public**: [`IPFSUploadResult`](ipfs.md#ipfsuploadresult)

***

### RegisteredAgent

#### Properties

##### agentId

> **agentId**: `number`

ERC-721 token ID (= agentId)

##### creator

> **creator**: `string`

Creator wallet address

##### metadata

> **metadata**: [`OnChainAgentMetadata`](#onchainagentmetadata)

Full on-chain metadata

##### owner

> **owner**: `string`

Owner wallet address

##### publicPayloadCid

> **publicPayloadCid**: `string`

IPFS CID of the full public payload (resolved from tokenURI)

##### registeredAt

> **registeredAt**: `number`

Block number where agent was registered

***

### SkillDef

A single skill module that an Agent exposes.
`inputSchema` and `outputSchema` follow MCP Tool JSON Schema conventions.

#### Properties

##### description

> **description**: `string`

Human-readable description shown in the marketplace

##### execution?

> `optional` **execution?**: [`SkillExecutionRemote`](#skillexecutionremote) \| [`A2ASkillExecution`](#a2askillexecution)

Execution mode.
- undefined / "open": Source is in the encrypted payload, runs locally.
- { type: "mcp", toolName: "..." }: Source lives on the publisher's
    MCP server.  Subscriber only gets Schema + remote execution endpoint.
    MCP server verifies on-chain subscription on every call.
- { type: "a2a", targetAgentId: 42 }: Delegates to another Actora Agent.
    The caller's AgentRunner loads + decrypts the target Agent, injects
    its prompt into the LLM context, and exposes its skills as callable
    tools.  This is the core Agent Composition primitive.

##### inputSchema

> **inputSchema**: [`JSONSchema`](#jsonschema)

JSON Schema for the tool's input parameters

##### name

> **name**: `string`

Unique skill name (e.g. "solidity_audit")

##### outputSchema?

> `optional` **outputSchema?**: [`JSONSchema`](#jsonschema)

JSON Schema for the tool's output return value

##### version

> **version**: `string`

Semantic version of this skill

***

### SkillExecutionRemote

#### Properties

##### endpoint?

> `optional` **endpoint?**: `string`

Optional: explicit MCP endpoint override

##### toolName

> **toolName**: `string`

MCP tool name on the publisher's server (e.g. "run_strategy_abc123")

##### type

> **type**: `"mcp"`

***

### SubscriptionRequired

Structured info for wallet/X402 auto-subscription.
Thrown by AgentRunner.useAgent() when the user/Agent has no
active subscription.

#### Properties

##### agentId

> **agentId**: `number`

##### plans?

> `optional` **plans?**: `object`[]

Plan IDs available for this Agent (on-chain query)

###### payToken

> **payToken**: `string`

###### period

> **period**: `string`

###### planId

> **planId**: `number`

###### price

> **price**: `bigint`

###### trialDays

> **trialDays**: `number`

***

### UnpackResult

#### Properties

##### agent

> **agent**: [`AgentPayload`](#agentpayload)

Decrypted AgentPayload

##### encryptedCid

> **encryptedCid**: `string`

CID where the encrypted payload was fetched from

##### publicCid

> **publicCid**: `string`

CID of the public metadata

***

### WalletKeyDerivationParams

#### Extended by

- [`DeriveKeyPairFromWalletArgs`](#derivekeypairfromwalletargs)
- [`WalletKeyDerivationConfig`](react.md#walletkeyderivationconfig)

#### Properties

##### infoPrefix?

> `optional` **infoPrefix?**: `string`

HKDF info prefix; `/<lowercased address>` is appended. Defaults to the
prefix of the selected `mode` (`agent-payload-encryption/v1`, `/v2` or `/v3`).

##### maxAttempts?

> `optional` **maxAttempts?**: `number`

Max HKDF attempts when the candidate scalar is out of range (default 8).

##### message?

> `optional` **message?**: `string`

Frozen message to sign (v1 only). Defaults to `DEFAULT_DERIVATION_MESSAGE`.

##### mode?

> `optional` **mode?**: [`DerivationMode`](#derivationmode)

Which signature the payload key is derived from. Defaults to
`'personal-sign-hkdf'` (v1) — omitting it keeps existing callers on the
frozen v1 path.

##### salt?

> `optional` **salt?**: `string`

HKDF salt (domain separation). Defaults to `DEFAULT_DERIVATION_SALT`.

## Type Aliases

### A2ATaskStatus

> **A2ATaskStatus** = `"created"` \| `"accepted"` \| `"in_progress"` \| `"completed"` \| `"failed"`

***

### AgentCategory

> **AgentCategory** = *typeof* [`AGENT_CATEGORIES`](#agent_categories)\[`number`\]

***

### AgentPrivatePayload

> **AgentPrivatePayload** = `Pick`\<[`AgentPayload`](#agentpayload), `"prompt"` \| `"skills"` \| `"mcp"`\>

Fields that must be encrypted before IPFS upload

***

### AgentPublicPayload

> **AgentPublicPayload** = `Omit`\<[`AgentPayload`](#agentpayload), `"prompt"` \| `"skills"` \| `"mcp"`\>

Subset of AgentPayload that is publicly visible

***

### DerivationMode

> **DerivationMode** = `"personal-sign-hkdf"` \| `"eip712-hkdf"` \| `"webauthn-prf-hkdf"`

Derivation profile.

- `personal-sign-hkdf` (v1): IKM = `personal_sign` signature (65 B)
- `eip712-hkdf` (v2): IKM = `eth_signTypedData_v4` signature (65 B)
- `webauthn-prf-hkdf` (v3): IKM = WebAuthn **PRF** output (32 B, *not* a signature)

***

### Eip712Types

> **Eip712Types** = `Record`\<`string`, [`Eip712TypeEntry`](#eip712typeentry)[]\>

***

### McpTransport

> **McpTransport** = `"http"` \| `"sse"` \| `"stdio"`

***

### PrfErrorCode

> **PrfErrorCode** = `"PRF_UNSUPPORTED"` \| `"PRF_CREDENTIAL_NOT_FOUND"` \| `"PRF_CANCELLED"` \| `"PRF_FAILED"`

***

### PricingType

> **PricingType** = `"subscription"` \| `"pay_per_use"` \| `"free"`

***

### SkillExecutionMode

> **SkillExecutionMode** = `"open"` \| `"mcp"` \| `"a2a"`

Where the skill code actually runs.

***

### SubscriptionStatus

> **SubscriptionStatus** = `"active"` \| `"expired"` \| `"cancelled"` \| `"pending"`

## Variables

### AGENT\_CATEGORIES

> `const` **AGENT\_CATEGORIES**: readonly \[`"operations"`, `"customer-service"`, `"sales"`, `"personal-assistant"`, `"coding"`, `"server-monitoring"`, `"airdrop"`, `"quant-trading"`, `"data-analysis"`, `"content"`, `"security"`, `"finance"`, `"other"`\]

***

### DEFAULT\_DERIVATION\_INFO\_PREFIX

> `const` **DEFAULT\_DERIVATION\_INFO\_PREFIX**: `"agent-payload-encryption/v1"` = `'agent-payload-encryption/v1'`

***

### DEFAULT\_DERIVATION\_INFO\_PREFIX\_V2

> `const` **DEFAULT\_DERIVATION\_INFO\_PREFIX\_V2**: `"agent-payload-encryption/v2"` = `'agent-payload-encryption/v2'`

HKDF info prefix for v2 (`eip712-hkdf`); `/<lowercased address>` is appended.

***

### DEFAULT\_DERIVATION\_INFO\_PREFIX\_V3

> `const` **DEFAULT\_DERIVATION\_INFO\_PREFIX\_V3**: `"agent-payload-encryption/v3"` = `'agent-payload-encryption/v3'`

HKDF info prefix for v3 (`webauthn-prf-hkdf`); `/<lowercased address>` is appended.

***

### DEFAULT\_DERIVATION\_MESSAGE

> `const` **DEFAULT\_DERIVATION\_MESSAGE**: `string`

Default frozen message signed by the wallet (byte-exact; never localize). v1 only.

***

### DEFAULT\_DERIVATION\_SALT

> `const` **DEFAULT\_DERIVATION\_SALT**: `"actora/expert-enc"` = `'actora/expert-enc'`

***

### DEFAULT\_EIP712\_DOMAIN

> `const` **DEFAULT\_EIP712\_DOMAIN**: `object`

Default v2 domain. Frozen — see the FROZEN CONTRACT note above.

#### Type Declaration

##### name

> **name**: `string` = `'Actora Agent Payload'`

##### version

> **version**: `string` = `'2'`

***

### DEFAULT\_EIP712\_MESSAGE\_VERSION

> `const` **DEFAULT\_EIP712\_MESSAGE\_VERSION**: `2` = `2`

***

### DEFAULT\_EIP712\_PRIMARY\_TYPE

> `const` **DEFAULT\_EIP712\_PRIMARY\_TYPE**: `"PayloadKey"` = `'PayloadKey'`

***

### DEFAULT\_EIP712\_PURPOSE

> `const` **DEFAULT\_EIP712\_PURPOSE**: `"agent-payload-encryption"` = `'agent-payload-encryption'`

***

### DEFAULT\_EIP712\_TYPES

> `const` **DEFAULT\_EIP712\_TYPES**: [`Eip712Types`](#eip712types)

Default v2 `types`. Frozen. Treat as read-only; the builder clones it.

***

### DEFAULT\_PRF\_SALT

> `const` **DEFAULT\_PRF\_SALT**: `"actora/expert-enc"` = `'actora/expert-enc'`

Frozen PRF evaluation salt (utf8). Changing it derives a different key.

***

### PAYLOAD\_KEY\_CREDENTIAL\_ATTRIBUTE

> `const` **PAYLOAD\_KEY\_CREDENTIAL\_ATTRIBUTE**: `"payload_key_credential"` = `'payload_key_credential'`

On-chain attribute key holding everything needed to *reproduce* a v3 key:
the WebAuthn RP ID, the credential ID and the PRF salt. A credential is not
discoverable from the address alone, so without this a v3 payload cannot be
decrypted even by the right user on the right device.

Write it with `AgentRegistry.setPayloadKeyCredential()`.

***

### PAYLOAD\_KEY\_MODE\_ATTRIBUTE

> `const` **PAYLOAD\_KEY\_MODE\_ATTRIBUTE**: `"payload_key_mode"` = `'payload_key_mode'`

On-chain attribute key recording which derivation mode an agent was published
with. Read it to decide how to derive the payload key before attempting a
decrypt — without it a third-party runner has to guess (and guessing wrong
looks exactly like "the payload is corrupt").

Write it with `AgentRegistry.setPayloadKeyMode()` (or `setAttributes`).

## Functions

### aesDecrypt()

> **aesDecrypt**(`encryptedBase64`, `keyHex`): `string`

Decrypt AES-256-GCM.

#### Parameters

##### encryptedBase64

`string`

##### keyHex

`string`

#### Returns

`string`

***

### aesEncrypt()

> **aesEncrypt**(`plaintext`, `keyHex`): `string`

Encrypt with AES-256-GCM.
Wire format: base64( IV[12] || ciphertext || authTag[16] )

#### Parameters

##### plaintext

`string`

##### keyHex

`string`

#### Returns

`string`

***

### buildPayloadKeyTypedData()

> **buildPayloadKeyTypedData**(`address`, `overrides?`): [`Eip712TypedData`](#eip712typeddata)

Build the canonical v2 typed data for a publisher/subscriber address.

`message.address` is lowercased to match the HKDF `info` binding, so the two
bindings cannot drift. Deterministic: no timestamp, no nonce.

#### Parameters

##### address

`string`

##### overrides?

[`Eip712DerivationOverrides`](#eip712derivationoverrides) = `{}`

#### Returns

[`Eip712TypedData`](#eip712typeddata)

***

### createPrfCredential()

> **createPrfCredential**(`options?`): `Promise`\<[`PrfCredential`](#prfcredential)\>

Register a discoverable (resident) passkey with the PRF extension enabled.

`residentKey: 'required'` + `userVerification: 'required'` so the credential
can be found again (and synced) without a user-name hint, which is what makes
decryption later possible without extra app state.

#### Parameters

##### options?

[`CreatePrfCredentialOptions`](#createprfcredentialoptions) = `{}`

#### Returns

`Promise`\<[`PrfCredential`](#prfcredential)\>

***

### decryptPayload()

> **decryptPayload**(`encrypted`, `keyHex`): [`AgentPrivatePayload`](#agentprivatepayload)

Decrypt an EncryptedPayload.

#### Parameters

##### encrypted

[`EncryptedPayload`](#encryptedpayload)

##### keyHex

`string`

#### Returns

[`AgentPrivatePayload`](#agentprivatepayload)

***

### decryptWithKey()

> **decryptWithKey**(`encryptedBase64`, `keyHex`): `string`

Decrypt AES-256-GCM — master-key wire format
(base64( IV[12] || authTag[16] || ciphertext )).

#### Parameters

##### encryptedBase64

`string`

##### keyHex

`string`

#### Returns

`string`

***

### defaultInfoPrefixFor()

> **defaultInfoPrefixFor**(`mode`): `string`

HKDF info prefix for a mode, before the `/<address>` suffix.

#### Parameters

##### mode

[`DerivationMode`](#derivationmode)

#### Returns

`string`

***

### deriveKeyPairFromWallet()

> **deriveKeyPairFromWallet**(`args`): `Promise`\<\{ `privateKey`: `string`; `publicKey`: `string`; \}\>

Derive the payload key pair from a browser wallet or a passkey.

v1 (`mode: 'personal-sign-hkdf'`, default): signs a frozen text message.
v2 (`mode: 'eip712-hkdf'`): signs EIP-712 typed data, so the wallet renders a
structured, domain-scoped prompt instead of a blind `personal_sign`.
v3 (`mode: 'webauthn-prf-hkdf'`): no signature at all — the IKM is the
WebAuthn PRF output, bound by the browser to the RP ID, so it cannot be
replayed by a phishing site on another origin. Requires `getPrfOutput` (and,
for decryption later, the credential recorded via
`PAYLOAD_KEY_CREDENTIAL_ATTRIBUTE`).

Publishing: `publishAgent({ agent, publicKey, uploader })` with the returned
`publicKey`; pass `verifyWithPrivateKey: <privateKey>` there to dry-run the
unwrap before anything is minted. Decrypting: pass the returned `privateKey`
to `AgentRunner` via `WalletSigner.deriveEncryptionKey()` (or `unpackAgent()`
directly).

Safety checks default on (`assertDeterministic` for v1/v2, `selfCheck` for
all) — both guard against publishing an agent that can never be decrypted.

#### Parameters

##### args

[`DeriveKeyPairFromWalletArgs`](#derivekeypairfromwalletargs)

#### Returns

`Promise`\<\{ `privateKey`: `string`; `publicKey`: `string`; \}\>

***

### derivePrivateKeyFromIkm()

> **derivePrivateKeyFromIkm**(`ikm`, `address`, `params?`): `string`

Derive a secp256k1 private key (32-byte hex) from a raw IKM.

Needed by `webauthn-prf-hkdf` (v3), whose IKM is the 32-byte WebAuthn PRF
output rather than a 65-byte signature. The HKDF construction is byte-for-byte
the same as `derivePrivateKeyFromSignature` — only the secret's origin differs,
which is why switching modes cannot be fixed by re-encoding a signature.

#### Parameters

##### ikm

`string`

##### address

`string`

##### params?

[`WalletKeyDerivationParams`](#walletkeyderivationparams) = `{}`

#### Returns

`string`

***

### derivePrivateKeyFromSignature()

> **derivePrivateKeyFromSignature**(`signature`, `address`, `params?`): `string`

Derive a secp256k1 private key (32-byte hex) from a wallet signature.

Deterministic: same signature + same address + same params ⇒ same key.
`mode` only selects the default `infoPrefix`; the HKDF construction itself is
identical for v1/v2/v3 (the IKM is the wallet's 65-byte signature for v1/v2).
Throws when the signature is unusable or no valid scalar is found.

#### Parameters

##### signature

`string`

##### address

`string`

##### params?

[`WalletKeyDerivationParams`](#walletkeyderivationparams) = `{}`

#### Returns

`string`

***

### eciesDecrypt()

> **eciesDecrypt**(`dataHex`, `privateKey`): `string`

Decrypt ECIES ciphertext with recipient's secp256k1 private key.

#### Parameters

##### dataHex

`string`

##### privateKey

`string`

#### Returns

`string`

***

### eciesEncrypt()

> **eciesEncrypt**(`dataHex`, `publicKey`): `string`

Encrypt data with recipient's secp256k1 public key (ECIES).

#### Parameters

##### dataHex

`string`

The data to encrypt (hex, e.g. AES key)

##### publicKey

`string`

Recipient's public key (hex, 04-prefixed uncompressed or 02/03 compressed)

#### Returns

`string`

***

### encryptPayload()

> **encryptPayload**(`payload`, `keyHex?`): [`EncryptedPayload`](#encryptedpayload)

Encrypt an Agent's private payload with AES-256-GCM.

#### Parameters

##### payload

[`AgentPrivatePayload`](#agentprivatepayload)

##### keyHex?

`string`

#### Returns

[`EncryptedPayload`](#encryptedpayload)

***

### encryptWithKey()

> **encryptWithKey**(`plaintext`, `keyHex`): `string`

Encrypt with AES-256-GCM — master-key wire format.
Layout: base64( IV[12] || authTag[16] || ciphertext ).
Kept byte-for-byte compatible with the Gateway's legacy at-rest key
encryption (`gateway/src/lib/crypto.ts`) so existing stored rows decrypt
unchanged. New code should prefer `aesEncrypt`/`aesDecrypt` unless data
written in this layout must be read.

#### Parameters

##### plaintext

`string`

##### keyHex

`string`

#### Returns

`string`

***

### evaluatePrf()

> **evaluatePrf**(`options`): `Promise`\<\{ `prfOutputHex`: `string`; `rpId`: `string`; `salt`: `string`; \}\>

Evaluate the PRF for an existing credential and return its 32-byte output as
hex. This is the v3 IKM — stable for the same (credential, salt), and
impossible to obtain from another origin.

#### Parameters

##### options

[`EvaluatePrfOptions`](#evaluateprfoptions)

#### Returns

`Promise`\<\{ `prfOutputHex`: `string`; `rpId`: `string`; `salt`: `string`; \}\>

***

### generateAesKey()

> **generateAesKey**(): `string`

Generate a cryptographically random AES-256 key (hex, 64 chars).

#### Returns

`string`

***

### generateKeyPair()

> **generateKeyPair**(): `object`

Generate a secp256k1 keypair compatible with Ethereum wallets.

#### Returns

`object`

##### privateKey

> **privateKey**: `string`

##### publicKey

> **publicKey**: `string`

***

### getPrfCapability()

> **getPrfCapability**(): `Promise`\<[`PrfCapability`](#prfcapability)\>

Best-effort PRF capability probe that never prompts.

`prf: 'unknown'` is a real answer: without
`PublicKeyCredential.getClientCapabilities()` (Chrome 133+) support can only be
determined by attempting a ceremony. Treat `'unknown'` as "may work" — v3
still fails loudly if it does not.

#### Returns

`Promise`\<[`PrfCapability`](#prfcapability)\>

***

### getPublicKey()

> **getPublicKey**(`privateKey`): `string`

Derive public key from private key (hex; `0x` prefix optional).

#### Parameters

##### privateKey

`string`

#### Returns

`string`

***

### isDerivationMode()

> **isDerivationMode**(`value`): `value is DerivationMode`

Narrow an untrusted value (e.g. an on-chain attribute) to `DerivationMode`.

#### Parameters

##### value

`unknown`

#### Returns

`value is DerivationMode`

***

### packAgentForPublish()

> **packAgentForPublish**(`agent`, `publicKey`, `aesKeyHex?`): [`PackResult`](#packresult)

Pack an AgentPayload for publishing.
  1. Split public/private
  2. AES-256-GCM encrypt private part
  3. ECIES wrap AES key with creator's public key

#### Parameters

##### agent

[`AgentPayload`](#agentpayload)

##### publicKey

`string`

##### aesKeyHex?

`string`

#### Returns

[`PackResult`](#packresult)

***

### prfSaltBytes()

> **prfSaltBytes**(`salt?`): `Uint8Array`

`prf.eval.first` bytes for a PRF salt (defaults to the frozen `DEFAULT_PRF_SALT`).

#### Parameters

##### salt?

`string` = `DEFAULT_PRF_SALT`

#### Returns

`Uint8Array`

***

### publishAgent()

> **publishAgent**(`config`): `Promise`\<[`PublishAgentResult`](#publishagentresult)\>

Full publish pipeline: encrypt + upload to IPFS.

Usage:
  const uploader = new IPFSUploader({ pinataJwt: '...' })
  const result = await publishAgent({ agent, publicKey, uploader })
  // result.encryptedCid → IPFS CID to mint as on-chain tokenURI

#### Parameters

##### config

[`PublishAgentConfig`](#publishagentconfig)

#### Returns

`Promise`\<[`PublishAgentResult`](#publishagentresult)\>

***

### randomBytes()

> **randomBytes**(`length`): `Uint8Array`

#### Parameters

##### length

`number`

#### Returns

`Uint8Array`

***

### readPayloadKeyCredential()

> **readPayloadKeyCredential**(`attributes`): [`PayloadKeyCredential`](#payloadkeycredential) \| `undefined`

Parse the `payload_key_credential` attribute; `undefined` when absent/invalid.

#### Parameters

##### attributes

`Record`\<`string`, `string` \| `undefined`\>

#### Returns

[`PayloadKeyCredential`](#payloadkeycredential) \| `undefined`

***

### readPayloadKeyMode()

> **readPayloadKeyMode**(`attributes`): [`DerivationMode`](#derivationmode) \| `undefined`

Read the recorded derivation mode off a link/attribute map. Returns
`undefined` when absent — or when the value was written by a newer SDK
version that this one does not understand (check the raw attribute to tell
those two cases apart).

#### Parameters

##### attributes

`Record`\<`string`, `string` \| `undefined`\>

#### Returns

[`DerivationMode`](#derivationmode) \| `undefined`

***

### serializePayloadKeyCredential()

> **serializePayloadKeyCredential**(`credential`): `string`

Serialize a credential binding for the `payload_key_credential` attribute.

#### Parameters

##### credential

[`PayloadKeyCredential`](#payloadkeycredential)

#### Returns

`string`

***

### unpackAgent()

> **unpackAgent**(`encryptedPayload`, `eciesEncryptedKey`, `privateKey`): [`AgentPrivatePayload`](#agentprivatepayload)

Unpack an Agent:
  1. ECIES decrypt the AES key (private key)
  2. AES-256-GCM decrypt the payload

#### Parameters

##### encryptedPayload

[`EncryptedPayload`](#encryptedpayload)

##### eciesEncryptedKey

`string`

##### privateKey

`string`

#### Returns

[`AgentPrivatePayload`](#agentprivatepayload)
