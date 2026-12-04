[**@actora/sdk**](index.md)

***

[@actora/sdk](index.md) / agent

# agent

## Classes

### AgentRunner

#### Constructors

##### Constructor

> **new AgentRunner**(`config`): [`AgentRunner`](#agentrunner)

###### Parameters

###### config

[`AgentRunnerConfig`](#agentrunnerconfig)

###### Returns

[`AgentRunner`](#agentrunner)

#### Methods

##### packForPublish()

> **packForPublish**(`payload`, `publicKey`): [`PackResult`](core.md#packresult)

Pack an AgentPayload for publishing (encryption only, no IPFS upload).
Caller is responsible for IPFS upload and on-chain registration.

###### Parameters

###### payload

[`AgentPayload`](core.md#agentpayload)

###### publicKey

`string`

###### Returns

[`PackResult`](core.md#packresult)

##### useAgent()

> **useAgent**(`agentId`): `Promise`\<[`AgentRunContext`](#agentruncontext)\>

Load and decrypt an Agent, returning a run context ready to inject
into any LLM conversation.

Steps:
  1. Verify on-chain subscription (frontend check)
  2. Fetch metadata → get encryptedPayloadCid + eciesEncryptedKey
  3. IPFS fetch encrypted payload
  4. Unpack the AES key (config.unpack / config.aesKeyHex /
     wallet.deriveEncryptionKey() / wallet.getPrivateKey())
  5. AES-256-GCM decrypt payload → { prompt, skills, mcp }
  6. Build RunnableSkill wrappers (Open: local stub, Closed: MCP remote)

###### Parameters

###### agentId

`number`

###### Returns

`Promise`\<[`AgentRunContext`](#agentruncontext)\>

## Interfaces

### A2ASkillResult

Standard return type for A2A skill execution.
The calling LLM receives the sub-Agent's prompt and skills
and can inject them into the conversation.

#### Properties

##### agentId

> **agentId**: `number`

On-chain Agent ID that was delegated to

##### callerInput

> **callerInput**: `Record`\<`string`, `unknown`\>

The original input passed by the caller

##### prompt

> **prompt**: `string`

Sub-Agent's decrypted system prompt

##### skills

> **skills**: `object`[]

Sub-Agent's skills (name + description + schema only, no execute)

###### description

> **description**: `string`

###### inputSchema

> **inputSchema**: `Record`\<`string`, `unknown`\>

###### name

> **name**: `string`

***

### AgentRunContext

#### Properties

##### agentId

> **agentId**: `number`

Agent NFT token ID

##### mcp

> **mcp**: `object`

MCP connection info

###### toolFilter?

> `optional` **toolFilter?**: `string`[]

###### type

> **type**: `string`

###### url?

> `optional` **url?**: `string`

##### prompt

> **prompt**: `string`

System prompt — inject into LLM conversation

##### skills

> **skills**: [`RunnableSkill`](#runnableskill)[]

All skills with execution metadata

##### subscriptionExpiry

> **subscriptionExpiry**: `number`

Subscription expiry timestamp (0 = unknown)

***

### AgentRunnerConfig

#### Properties

##### aesKeyHex?

> `optional` **aesKeyHex?**: `string`

OPTIONAL — already-resolved AES key (hex): skips the ECIES step entirely.
Useful when the key was delivered out-of-band for this session.

##### ipfsFetcher?

> `optional` **ipfsFetcher?**: [`IPFSFetcher`](registry.md#ipfsfetcher)

IPFS fetcher instance (creates default if omitted).

##### ipfsGateways?

> `optional` **ipfsGateways?**: `string`[]

IPFS gateway list (overrides IPFSFetcher defaults).

##### reader

> **reader**: [`OnChainReader`](#onchainreader)

On-chain data reader (injected from viem/wagmi).

##### unpack?

> `optional` **unpack?**: (`encryptedPayload`, `eciesEncryptedKey`) => [`AgentPrivatePayload`](core.md#agentprivatepayload) \| `Promise`\<[`AgentPrivatePayload`](core.md#agentprivatepayload)\>

OPTIONAL — host-supplied unpacker: the host decides where the content key
comes from (gateway-mediated key, session key, HSM, …). Highest priority.

###### Parameters

###### encryptedPayload

[`EncryptedPayload`](core.md#encryptedpayload)

###### eciesEncryptedKey

`string`

###### Returns

[`AgentPrivatePayload`](core.md#agentprivatepayload) \| `Promise`\<[`AgentPrivatePayload`](core.md#agentprivatepayload)\>

##### wallet

> **wallet**: [`WalletSigner`](#walletsigner)

Wallet signer (injected from wagmi).

***

### OnChainReader

Minimal on-chain reader interface — implement with viem.

#### Methods

##### getAttributes()

> **getAttributes**(`agentId`): `Promise`\<`Record`\<`string`, `string`\>\>

Get agent metadata attributes (returned as key-value pairs).

###### Parameters

###### agentId

`number`

###### Returns

`Promise`\<`Record`\<`string`, `string`\>\>

##### getTokenURI()

> **getTokenURI**(`agentId`): `Promise`\<`string`\>

Read tokenURI from IdentityRegistry by tokenId.

###### Parameters

###### agentId

`number`

###### Returns

`Promise`\<`string`\>

##### hasActiveSubscription()

> **hasActiveSubscription**(`address`, `agentId`): `Promise`\<`boolean`\>

Check if `address` has an active subscription for `agentId`.

###### Parameters

###### address

`string`

###### agentId

`number`

###### Returns

`Promise`\<`boolean`\>

***

### RunnableSkill

#### Properties

##### a2aTargetAgentId?

> `optional` **a2aTargetAgentId?**: `number`

If mode='a2a', the on-chain Agent ID being delegated to

##### available?

> `optional` **available?**: `boolean`

false = declarative (open) skill with no local executor. Defaults to true.
Callers that surface tools to an LLM must filter these out — invoking them
always throws.

##### description

> **description**: `string`

##### inputSchema

> **inputSchema**: `Record`\<`string`, `unknown`\>

##### mode

> **mode**: `"mcp"` \| `"a2a"` \| `"open"`

Execution mode

##### name

> **name**: `string`

##### outputSchema?

> `optional` **outputSchema?**: `Record`\<`string`, `unknown`\>

#### Methods

##### execute()

> **execute**(`input`): `Promise`\<`unknown`\>

Execute this skill with the given input.
- Open: runs locally (caller provides implementation)
- MCP: POSTs to the publisher's MCP server
- A2A: loads target Agent context (prompt+skills) via AgentRunner

###### Parameters

###### input

`Record`\<`string`, `unknown`\>

###### Returns

`Promise`\<`unknown`\>

***

### WalletSigner

Minimal wallet signer interface — implement with wagmi/viem.

#### Methods

##### deriveEncryptionKey()?

> `optional` **deriveEncryptionKey**(): `Promise`\<`string`\>

OPTIONAL — derive an ECIES-decryptable secp256k1 private key (hex) WITHOUT
exporting the account key. This is the only browser-compatible path for
EIP-1193 injected wallets: derive it from a deterministic `personal_sign`
signature (see `deriveKeyPairFromWallet`).

###### Returns

`Promise`\<`string`\>

##### getAddress()

> **getAddress**(): `Promise`\<`string`\>

Get the current wallet address.

###### Returns

`Promise`\<`string`\>

##### getPrivateKey()?

> `optional` **getPrivateKey**(): `Promise`\<`string`\>

OPTIONAL — export the account's raw private key. Only key material the
process already holds can satisfy this (Node / CLI / keystore / MPC);
injected browser wallets cannot.

###### Returns

`Promise`\<`string`\>

##### signMessage()

> **signMessage**(`message`): `Promise`\<`string`\>

Sign a message (for authentication to MCP servers).

###### Parameters

###### message

`string`

###### Returns

`Promise`\<`string`\>
