[**@actora/sdk**](index.md)

***

[@actora/sdk](index.md) / registry

# registry

## Classes

### AgentRegistry

#### Constructors

##### Constructor

> **new AgentRegistry**(`config`): [`AgentRegistry`](#agentregistry)

###### Parameters

###### config

[`AgentRegistryConfig`](#agentregistryconfig)

###### Returns

[`AgentRegistry`](#agentregistry)

#### Methods

##### agentExists()

> **agentExists**(`agentId`): `Promise`\<`boolean`\>

Check if an agent exists（legacy `agentExists`；standard 用 `ownerOf` 试探）。

###### Parameters

###### agentId

`number`

###### Returns

`Promise`\<`boolean`\>

##### getAgentMetadata()

> **getAgentMetadata**(`agentId`): `Promise`\<[`StructuredAgentMetadata`](#structuredagentmetadata)\>

Structured metadata for one agent.
Combines on-chain attributes (encryptedPayloadCid / eciesEncryptedKey /
publicPayloadCid) with the tokenURI JSON (name/description/capabilities/skills).
`isActive` defaults to on-chain existence, overridable via tokenURI JSON.

###### Parameters

###### agentId

`number`

###### Returns

`Promise`\<[`StructuredAgentMetadata`](#structuredagentmetadata)\>

##### getAgentsByOwner()

> **getAgentsByOwner**(`owner`): `Promise`\<`number`[]\>

Get all agent IDs owned by an address.
legacy ：直接读 `getAgentsByOwner`；
standard：标准注册表没有该视图 → 由 `Transfer` 日志推导每个 token 的最新持有者。

###### Parameters

###### owner

`` `0x${string}` ``

###### Returns

`Promise`\<`number`[]\>

##### getAgentWallet()

> **getAgentWallet**(`agentId`): `Promise`\<`` `0x${string}` ``\>

读取 agent 的验证钱包（canonical `getAgentWallet`；未绑定返回 0x0）。

###### Parameters

###### agentId

`number`

###### Returns

`Promise`\<`` `0x${string}` ``\>

##### getAllAgents()

> **getAllAgents**(`options?`): `Promise`\<[`AgentSummary`](#agentsummary)[]\>

Batch-read all agents in a contiguous ID range with optional filters.
Replaces the manual binary-search + per-ID ownerOf loop used by chain-sync.

###### Parameters

###### options?

[`GetAllAgentsOptions`](#getallagentsoptions) = `{}`

###### Returns

`Promise`\<[`AgentSummary`](#agentsummary)[]\>

##### getAttributes()

> **getAttributes**(`agentId`): `Promise`\<`Record`\<`string`, `string`\>\>

Get all metadata attributes for an agent as key-value pairs.

###### Parameters

###### agentId

`number`

###### Returns

`Promise`\<`Record`\<`string`, `string`\>\>

##### getCurrentAgentId()

> **getCurrentAgentId**(): `Promise`\<`number`\>

Get the current agent counter（legacy `getCurrentAgentId`；standard 0-based → maxId+1）。

###### Returns

`Promise`\<`number`\>

##### getFlavor()

> **getFlavor**(): `Promise`\<`"legacy"` \| `"standard"`\>

注册表实现风格（缓存）：
  - `'standard'`：canonical ERC-8004（无 `totalAgents` 等旧视图，用日志/`ownerOf` 派生）
  - `'legacy'`  ：历史一代 / 早期 draft（读取走旧视图）

###### Returns

`Promise`\<`"legacy"` \| `"standard"`\>

##### getMetadata()

> **getMetadata**(`agentId`, `key`): `Promise`\<`string`\>

读取单个链上属性（canonical `getMetadata`）；UTF-8 解码，非法字节回退原始 hex。

###### Parameters

###### agentId

`number`

###### key

`string`

###### Returns

`Promise`\<`string`\>

##### getVersion()

> **getVersion**(): `Promise`\<`string`\>

注册表实现版本（canonical `getVersion`，标准实现返回 "2.0.0"）。

###### Returns

`Promise`\<`string`\>

##### isAuthorizedOrOwner()

> **isAuthorizedOrOwner**(`spender`, `agentId`): `Promise`\<`boolean`\>

spender 是否为 agent 的 owner 或被授权方（canonical `isAuthorizedOrOwner`）。

###### Parameters

###### spender

`` `0x${string}` ``

###### agentId

`number`

###### Returns

`Promise`\<`boolean`\>

##### maxAgentId()

> **maxAgentId**(): `Promise`\<`number`\>

当前最大 agentId；无 agent 时返回 `-1`。
  - legacy  ：`totalAgents()`（= 单调最大 ID）
  - standard：由 `Registered` 日志派生（标准合约没有计数器视图）
结果短时缓存（15s）。

###### Returns

`Promise`\<`number`\>

##### overwriteAttributes()

> **overwriteAttributes**(`agentId`, `attributes`): `Promise`\<`` `0x${string}` ``\>

整组覆盖写入链上属性（合约 `updateMetadata`）。

⚠️ 合约实现会先清空该 agent 的**全部属性键**（`delete _agentMetadataKeys`），
再写入传入数组 ⇒ **只传部分键会抹掉其余属性**（如 name/description/category/…）。
增量场景请用 `setAttributes()`。

###### Parameters

###### agentId

`number`

###### attributes

[`MetadataAttribute`](#metadataattribute)[]

###### Returns

`Promise`\<`` `0x${string}` ``\>

##### ownerOf()

> **ownerOf**(`agentId`): `Promise`\<`` `0x${string}` ``\>

agent 的 owner（ERC-721 `ownerOf`；不存在则 revert）。

###### Parameters

###### agentId

`number`

###### Returns

`Promise`\<`` `0x${string}` ``\>

##### register()

> **register**(`tokenURI`, `metadata`, `valueWei?`): `Promise`\<\{ `agentId`: `number`; `txHash`: `` `0x${string}` ``; \}\>

Register a new Agent NFT on-chain.

###### Parameters

###### tokenURI

`string`

IPFS URI of the public metadata (ipfs://...)

###### metadata

`object`[]

Key-value metadata (encryptedPayloadCid, eciesEncryptedKey, etc.)

###### valueWei?

`bigint`

Optional: native currency to send with registration

###### Returns

`Promise`\<\{ `agentId`: `number`; `txHash`: `` `0x${string}` ``; \}\>

##### registerSimple()

> **registerSimple**(`tokenURI`, `valueWei?`): `Promise`\<\{ `agentId`: `number`; `txHash`: `` `0x${string}` ``; \}\>

Simple register — just a tokenURI, no extra metadata.

###### Parameters

###### tokenURI

`string`

###### valueWei?

`bigint`

###### Returns

`Promise`\<\{ `agentId`: `number`; `txHash`: `` `0x${string}` ``; \}\>

##### setAgentURI()

> **setAgentURI**(`agentId`, `newURI`): `Promise`\<`` `0x${string}` ``\>

更新 agent 的 URI（canonical `setAgentURI`）。owner / approved 方可调用。

###### Parameters

###### agentId

`number`

###### newURI

`string`

###### Returns

`Promise`\<`` `0x${string}` ``\>

##### setAgentWallet()

> **setAgentWallet**(`agentId`, `newWallet`, `deadline`, `signature`): `Promise`\<`` `0x${string}` ``\>

绑定 agent 的验证钱包（canonical `setAgentWallet`）。
`signature` 为 newWallet 对 EIP-712 `AgentWalletSet(agentId,newWallet,owner,deadline)`
的签名（EOA 走 ECDSA / 智能合约钱包走 ERC-1271）；`deadline` 为 Unix 秒且不得超过
当前时间 5 分钟。owner 转让时合约会自动清除绑定。

###### Parameters

###### agentId

`number`

###### newWallet

`` `0x${string}` ``

###### deadline

`number`

###### signature

`` `0x${string}` ``

###### Returns

`Promise`\<`` `0x${string}` ``\>

##### setAttributes()

> **setAttributes**(`agentId`, `patch`): `Promise`\<`` `0x${string}` ``\>

增量更新链上属性：读回现有属性 → 合并 patch → 整组写回。
未在 `patch` 中出现的键保持原值（规避合约「整组覆盖」的破坏性语义）。

例（公开托管对话可读的技能集）：
  await registry.setAttributes(agentId, { skills: [{ name, description, inputSchema,
    execution: { type: 'mcp', endpoint, toolName } }] })

###### Parameters

###### agentId

`number`

###### patch

`Record`\<`string`, `unknown`\>

###### Returns

`Promise`\<`` `0x${string}` ``\>

##### setMetadata()

> **setMetadata**(`agentId`, `key`, `value`): `Promise`\<`` `0x${string}` ``\>

写入/更新单个链上属性（canonical `setMetadata`；非破坏性——不影响其他键）。

###### Parameters

###### agentId

`number`

###### key

`string`

###### value

`string`

###### Returns

`Promise`\<`` `0x${string}` ``\>

##### setPayloadKeyCredential()

> **setPayloadKeyCredential**(`agentId`, `credential`): `Promise`\<`` `0x${string}` ``\>

记录 v3（`webauthn-prf-hkdf`）解密所必需的两项绑定：WebAuthn RP ID 与
credentialId（PRF 盐可省，默认冻结值）。

v3 的密钥绑定在 (rpId, credential) 上，**无法从地址反推凭据** —— 不写这两个
字段，即使本人拿着正确的 passkey 也找不回派生密钥（表现与"载荷损坏"一样）。

  await registry.setPayloadKeyCredential(agentId, {
    rpId: 'app.example.com',
    credentialId,                       // createPrfCredential() 的返回值
    address: account.address,
  })

读取：`readPayloadKeyCredential(await registry.getAttributes(agentId))`

###### Parameters

###### agentId

`number`

###### credential

[`PayloadKeyCredential`](core.md#payloadkeycredential)

###### Returns

`Promise`\<`` `0x${string}` ``\>

##### setPayloadKeyMode()

> **setPayloadKeyMode**(`agentId`, `mode`): `Promise`\<`` `0x${string}` ``\>

记录该档案的 payload 派生 mode（链上属性 `payload_key_mode`）。

仅记录「宣称」值，合约不做校验，但这是跨实现的**标准字段**：
第三方 runner 据此判断该用 v1 还是 v2 派生，否则「用错 mode」与
「载荷损坏」在现象上完全一样。

  await registry.setPayloadKeyMode(agentId, 'eip712-hkdf')

读取：`readPayloadKeyMode(await registry.getAttributes(agentId))`

###### Parameters

###### agentId

`number`

###### mode

[`DerivationMode`](core.md#derivationmode)

###### Returns

`Promise`\<`` `0x${string}` ``\>

##### tokenURI()

> **tokenURI**(`agentId`): `Promise`\<`string`\>

Get the tokenURI for an agent.

###### Parameters

###### agentId

`number`

###### Returns

`Promise`\<`string`\>

##### totalAgents()

> **totalAgents**(): `Promise`\<`number`\>

Total number of registered agents（standard 0-based → maxId+1；legacy 计数器）。

###### Returns

`Promise`\<`number`\>

##### unsetAgentWallet()

> **unsetAgentWallet**(`agentId`): `Promise`\<`` `0x${string}` ``\>

清除 agent 的验证钱包绑定（canonical `unsetAgentWallet`）。

###### Parameters

###### agentId

`number`

###### Returns

`Promise`\<`` `0x${string}` ``\>

***

### IPFSFetcher

#### Constructors

##### Constructor

> **new IPFSFetcher**(`config?`): [`IPFSFetcher`](#ipfsfetcher)

###### Parameters

###### config?

[`IPFSFetcherConfig`](#ipfsfetcherconfig) = `{}`

###### Returns

[`IPFSFetcher`](#ipfsfetcher)

#### Accessors

##### cacheSize

###### Get Signature

> **get** **cacheSize**(): `number`

Number of cached entries.

###### Returns

`number`

#### Methods

##### clearCache()

> **clearCache**(`cid?`): `void`

Clear cache (optionally for a specific CID).

###### Parameters

###### cid?

`string`

###### Returns

`void`

##### fetchBatch()

> **fetchBatch**\<`T`\>(`cids`, `concurrency?`): `Promise`\<`Map`\<`string`, `T`\>\>

Batch fetch multiple CIDs with concurrency control.

###### Type Parameters

###### T

`T` = `unknown`

###### Parameters

###### cids

`string`[]

###### concurrency?

`number` = `5`

###### Returns

`Promise`\<`Map`\<`string`, `T`\>\>

##### fetchEncryptedPayload()

> **fetchEncryptedPayload**(`cid`): `Promise`\<[`EncryptedPayload`](core.md#encryptedpayload)\>

Fetch encrypted agent payload (validates algorithm).

###### Parameters

###### cid

`string`

###### Returns

`Promise`\<[`EncryptedPayload`](core.md#encryptedpayload)\>

##### fetchJSON()

> **fetchJSON**\<`T`\>(`cid`): `Promise`\<`T`\>

Fetch JSON from a single IPFS CID.

###### Type Parameters

###### T

`T` = `unknown`

###### Parameters

###### cid

`string`

###### Returns

`Promise`\<`T`\>

##### isValidCID()

> **isValidCID**(`cid`): `boolean`

Check if a string looks like a valid IPFS CID.

###### Parameters

###### cid

`string`

###### Returns

`boolean`

## Interfaces

### AgentRegistryConfig

#### Properties

##### contractAddress

> **contractAddress**: `` `0x${string}` ``

IdentityRegistry contract address

##### fromBlock?

> `optional` **fromBlock?**: `number`

日志派生读取的起始区块（canonical 标准没有 `totalAgents`/`getAgentsByOwner`
视图，需从 `Registered`/`Transfer` 日志派生）。默认 0。

##### publicClient

> **publicClient**: `object`

viem PublicClient for read calls

##### walletClient

> **walletClient**: `object`

viem WalletClient for write calls

***

### AgentSummary

Lightweight agent record returned by getAllAgents().

#### Properties

##### agentId

> **agentId**: `number`

##### createdAt

> **createdAt**: `number`

Unix timestamp (seconds); 0 when the tokenURI metadata has no createdAt.

##### metadata

> **metadata**: [`AgentSummaryMetadata`](#agentsummarymetadata-1)

##### owner

> **owner**: `string`

##### tokenURI

> **tokenURI**: `string`

***

### AgentSummaryMetadata

Public, human-readable subset of on-chain agent metadata.

#### Properties

##### capabilities

> **capabilities**: `string`[]

##### category?

> `optional` **category?**: `string`

Application category / use case (AGENT_CATEGORIES value; undefined = other).

##### description

> **description**: `string`

##### isActive

> **isActive**: `boolean`

Marketplace-visible availability; tokenURI JSON may override the default true.

##### name

> **name**: `string`

##### skills

> **skills**: `string`[]

***

### GetAllAgentsOptions

#### Properties

##### activeOnly?

> `optional` **activeOnly?**: `boolean`

Only return agents whose metadata.isActive === true (default: false).

##### batchSize?

> `optional` **batchSize?**: `number`

RPC batching size (default: 10).

##### capabilities?

> `optional` **capabilities?**: `string`[]

Only return agents whose capabilities include ALL of these (AND).

##### fromId?

> `optional` **fromId?**: `number`

First agent ID to scan (default: 0 for canonical standard, 1 for legacy).

##### toId?

> `optional` **toId?**: `number`

Last agent ID to scan (default: the max agent ID on chain).

***

### IPFSFetcherConfig

#### Properties

##### fallbackGateways?

> `optional` **fallbackGateways?**: `string`[]

Fallback gateways in order of preference

##### gateway?

> `optional` **gateway?**: `string`

Primary IPFS gateway (default: ipfs.io)

##### maxCache?

> `optional` **maxCache?**: `number`

Max cached entries (LRU-like eviction, default: 200)

##### timeoutMs?

> `optional` **timeoutMs?**: `number`

Request timeout in ms (default: 10_000)

***

### MetadataAttribute

单条链上属性；`value` 为明文文本，写入合约时编码为 bytes。

#### Properties

##### key

> **key**: `string`

##### value

> **value**: `string`

***

### StructuredAgentMetadata

Full structured metadata for one agent (on-chain keys + tokenURI JSON).

#### Properties

##### capabilities

> **capabilities**: `string`[]

##### category?

> `optional` **category?**: `string`

Application category / use case (AGENT_CATEGORIES value; '' = other).

##### description

> **description**: `string`

##### eciesEncryptedKey

> **eciesEncryptedKey**: `string`

##### encryptedPayloadCid

> **encryptedPayloadCid**: `string`

##### isActive

> **isActive**: `boolean`

##### name

> **name**: `string`

##### publicPayloadCid

> **publicPayloadCid**: `string`

##### skills

> **skills**: `string`[]

## Variables

### defaultIPFSFetcher

> `const` **defaultIPFSFetcher**: [`IPFSFetcher`](#ipfsfetcher)

Singleton-friendly default instance.

***

### REGISTRY\_VERSION

> `const` **REGISTRY\_VERSION**: `"0.1.0"` = `'0.1.0'`

***

### STANDARD\_IDENTITY\_ABI

> `const` **STANDARD\_IDENTITY\_ABI**: `object`

#### Type Declaration

##### getAgentWallet

> `readonly` **getAgentWallet**: `object`

###### getAgentWallet.inputs

> `readonly` **inputs**: readonly \[\{ `name`: `"agentId"`; `type`: `"uint256"`; \}\]

###### getAgentWallet.name

> `readonly` **name**: `"getAgentWallet"`

###### getAgentWallet.outputs

> `readonly` **outputs**: readonly \[\{ `name`: `""`; `type`: `"address"`; \}\]

###### getAgentWallet.stateMutability

> `readonly` **stateMutability**: `"view"`

###### getAgentWallet.type

> `readonly` **type**: `"function"`

##### getMetadata

> `readonly` **getMetadata**: `object`

###### getMetadata.inputs

> `readonly` **inputs**: readonly \[\{ `name`: `"agentId"`; `type`: `"uint256"`; \}, \{ `name`: `"metadataKey"`; `type`: `"string"`; \}\]

###### getMetadata.name

> `readonly` **name**: `"getMetadata"`

###### getMetadata.outputs

> `readonly` **outputs**: readonly \[\{ `name`: `""`; `type`: `"bytes"`; \}\]

###### getMetadata.stateMutability

> `readonly` **stateMutability**: `"view"`

###### getMetadata.type

> `readonly` **type**: `"function"`

##### getVersion

> `readonly` **getVersion**: `object`

###### getVersion.inputs

> `readonly` **inputs**: readonly \[\]

###### getVersion.name

> `readonly` **name**: `"getVersion"`

###### getVersion.outputs

> `readonly` **outputs**: readonly \[\{ `name`: `""`; `type`: `"string"`; \}\]

###### getVersion.stateMutability

> `readonly` **stateMutability**: `"pure"`

###### getVersion.type

> `readonly` **type**: `"function"`

##### isAuthorizedOrOwner

> `readonly` **isAuthorizedOrOwner**: `object`

###### isAuthorizedOrOwner.inputs

> `readonly` **inputs**: readonly \[\{ `name`: `"spender"`; `type`: `"address"`; \}, \{ `name`: `"agentId"`; `type`: `"uint256"`; \}\]

###### isAuthorizedOrOwner.name

> `readonly` **name**: `"isAuthorizedOrOwner"`

###### isAuthorizedOrOwner.outputs

> `readonly` **outputs**: readonly \[\{ `name`: `""`; `type`: `"bool"`; \}\]

###### isAuthorizedOrOwner.stateMutability

> `readonly` **stateMutability**: `"view"`

###### isAuthorizedOrOwner.type

> `readonly` **type**: `"function"`

##### ownerOf

> `readonly` **ownerOf**: `object`

###### ownerOf.inputs

> `readonly` **inputs**: readonly \[\{ `name`: `"tokenId"`; `type`: `"uint256"`; \}\]

###### ownerOf.name

> `readonly` **name**: `"ownerOf"`

###### ownerOf.outputs

> `readonly` **outputs**: readonly \[\{ `name`: `""`; `type`: `"address"`; \}\]

###### ownerOf.stateMutability

> `readonly` **stateMutability**: `"view"`

###### ownerOf.type

> `readonly` **type**: `"function"`

##### setAgentURI

> `readonly` **setAgentURI**: `object`

###### setAgentURI.inputs

> `readonly` **inputs**: readonly \[\{ `name`: `"agentId"`; `type`: `"uint256"`; \}, \{ `name`: `"newURI"`; `type`: `"string"`; \}\]

###### setAgentURI.name

> `readonly` **name**: `"setAgentURI"`

###### setAgentURI.outputs

> `readonly` **outputs**: readonly \[\]

###### setAgentURI.stateMutability

> `readonly` **stateMutability**: `"nonpayable"`

###### setAgentURI.type

> `readonly` **type**: `"function"`

##### setAgentWallet

> `readonly` **setAgentWallet**: `object`

###### setAgentWallet.inputs

> `readonly` **inputs**: readonly \[\{ `name`: `"agentId"`; `type`: `"uint256"`; \}, \{ `name`: `"newWallet"`; `type`: `"address"`; \}, \{ `name`: `"deadline"`; `type`: `"uint256"`; \}, \{ `name`: `"signature"`; `type`: `"bytes"`; \}\]

###### setAgentWallet.name

> `readonly` **name**: `"setAgentWallet"`

###### setAgentWallet.outputs

> `readonly` **outputs**: readonly \[\]

###### setAgentWallet.stateMutability

> `readonly` **stateMutability**: `"nonpayable"`

###### setAgentWallet.type

> `readonly` **type**: `"function"`

##### setMetadata

> `readonly` **setMetadata**: `object`

###### setMetadata.inputs

> `readonly` **inputs**: readonly \[\{ `name`: `"agentId"`; `type`: `"uint256"`; \}, \{ `name`: `"metadataKey"`; `type`: `"string"`; \}, \{ `name`: `"metadataValue"`; `type`: `"bytes"`; \}\]

###### setMetadata.name

> `readonly` **name**: `"setMetadata"`

###### setMetadata.outputs

> `readonly` **outputs**: readonly \[\]

###### setMetadata.stateMutability

> `readonly` **stateMutability**: `"nonpayable"`

###### setMetadata.type

> `readonly` **type**: `"function"`

##### unsetAgentWallet

> `readonly` **unsetAgentWallet**: `object`

###### unsetAgentWallet.inputs

> `readonly` **inputs**: readonly \[\{ `name`: `"agentId"`; `type`: `"uint256"`; \}\]

###### unsetAgentWallet.name

> `readonly` **name**: `"unsetAgentWallet"`

###### unsetAgentWallet.outputs

> `readonly` **outputs**: readonly \[\]

###### unsetAgentWallet.stateMutability

> `readonly` **stateMutability**: `"nonpayable"`

###### unsetAgentWallet.type

> `readonly` **type**: `"function"`

## Functions

### cidFromURI()

> **cidFromURI**(`uri`): `string`

Extract IPFS CID from an ipfs:// URI.

#### Parameters

##### uri

`string`

#### Returns

`string`

***

### parseTokenURIJSON()

> **parseTokenURIJSON**(`tokenURI`): `Record`\<`string`, `unknown`\> \| `null`

Parse base64 data-URI tokenURI → JSON metadata (null if not parseable).
Tolerant of contract bugs: trims trailing garbage after base64 padding,
repairs unterminated JSON (unclosed quotes/braces), and falls back to a
regex extraction of the name field.

#### Parameters

##### tokenURI

`string`

#### Returns

`Record`\<`string`, `unknown`\> \| `null`

***

### toAttributes()

> **toAttributes**(`patch`): [`MetadataAttribute`](#metadataattribute)[]

把 `{ key: value }` 规范化为链上属性数组：
  - 字符串原样；
  - 数字 / 布尔 → String()；
  - 数组 / 对象 → JSON.stringify（`skills` 等属性的链上约定是「UTF-8 文本 + JSON」）。
`undefined` / `null` 的键会被跳过。

#### Parameters

##### patch

`Record`\<`string`, `unknown`\>

#### Returns

[`MetadataAttribute`](#metadataattribute)[]

## References

### AgentSearchQuery

Re-exports [AgentSearchQuery](core.md#agentsearchquery)

***

### AgentSearchResult

Re-exports [AgentSearchResult](core.md#agentsearchresult)

***

### OnChainAgentMetadata

Re-exports [OnChainAgentMetadata](core.md#onchainagentmetadata)

***

### RegisteredAgent

Re-exports [RegisteredAgent](core.md#registeredagent)
