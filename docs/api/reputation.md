[**@actora/sdk**](index.md)

***

[@actora/sdk](index.md) / reputation

# reputation

## Classes

### ReputationRegistry

#### Constructors

##### Constructor

> **new ReputationRegistry**(`config`): [`ReputationRegistry`](#reputationregistry)

###### Parameters

###### config

[`ReputationConfig`](#reputationconfig)

###### Returns

[`ReputationRegistry`](#reputationregistry)

#### Methods

##### getClients()

> **getClients**(`agentId`): `Promise`\<`` `0x${string}` ``[]\>

给出反馈的客户地址列表（两版同签名）。

###### Parameters

###### agentId

`number`

###### Returns

`Promise`\<`` `0x${string}` ``[]\>

##### getFlavor()

> **getFlavor**(): `Promise`\<[`ReputationFlavor`](#reputationflavor)\>

实现风格（缓存）：`'standard'`=官方 canonical / `'legacy'`=历史实现。

###### Returns

`Promise`\<[`ReputationFlavor`](#reputationflavor)\>

##### getLastIndex()

> **getLastIndex**(`agentId`, `clientAddress`): `Promise`\<`number`\>

某客户在 agent 上的最后反馈索引（0 表示没有）。

###### Parameters

###### agentId

`number`

###### clientAddress

`` `0x${string}` ``

###### Returns

`Promise`\<`number`\>

##### getReputationSummary()

> **getReputationSummary**(`agentId`, `clients?`, `tag1?`, `tag2?`): `Promise`\<\{ `averageScore`: `number`; `count`: `number`; \}\>

legacy 兼容聚合（uint8 均分）。standard 下由 `getSummary` 归一到 0-100。

###### Parameters

###### agentId

`number`

###### clients?

`` `0x${string}` ``[] = `[]`

###### tag1?

`string` = `''`

###### tag2?

`string` = `''`

###### Returns

`Promise`\<\{ `averageScore`: `number`; `count`: `number`; \}\>

##### getSummary()

> **getSummary**(`agentId`, `clients?`, `tag1?`, `tag2?`): `Promise`\<[`ReputationSummary`](#reputationsummary)\>

聚合读取（标准形参）。

###### Parameters

###### agentId

`number`

###### clients?

`` `0x${string}` ``[] = `[]`

###### tag1?

`string` = `''`

###### tag2?

`string` = `''`

###### Returns

`Promise`\<[`ReputationSummary`](#reputationsummary)\>

###### Dev

legacy：转调 `getReputationSummary`（uint8 均分）→ 归一化为 `valueDecimals=0`；
     standard：转调标准 `getSummary`。
     注意：standard 下 `clients` 为空会 revert（标准要求显式传入客户地址）。

##### readFeedback()

> **readFeedback**(`agentId`, `clientAddress`, `index`): `Promise`\<[`ReputationFeedback`](#reputationfeedback)\>

单条反馈（标准形参）。

###### Parameters

###### agentId

`number`

###### clientAddress

`` `0x${string}` ``

###### index

`number`

###### Returns

`Promise`\<[`ReputationFeedback`](#reputationfeedback)\>

## Interfaces

### ReputationConfig

#### Properties

##### contractAddress

> **contractAddress**: `` `0x${string}` ``

##### publicClient

> **publicClient**: `object`

***

### ReputationFeedback

归一化的单条反馈（标准形参）。

#### Properties

##### isRevoked

> **isRevoked**: `boolean`

##### tag1

> **tag1**: `string`

##### tag2

> **tag2**: `string`

##### value

> **value**: `bigint`

##### valueDecimals

> **valueDecimals**: `number`

***

### ReputationSummary

归一化的信誉聚合结果（标准形参）。

#### Properties

##### count

> **count**: `number`

##### value

> **value**: `bigint`

##### valueDecimals

> **valueDecimals**: `number`

***

### SettlementDomain

#### Properties

##### chainId

> **chainId**: `number`

##### name

> **name**: `string`

##### verifyingContract

> **verifyingContract**: `` `0x${string}` ``

##### version

> **version**: `string`

***

### SettlementDomainResponse

#### Properties

##### chain

> **chain**: [`SettlementChain`](#settlementchain)

##### chainId

> **chainId**: `number`

##### domain

> **domain**: [`SettlementDomain`](#settlementdomain)

##### primaryType

> **primaryType**: `"SettlementProof"`

##### types

> **types**: `object`

###### SettlementProof

> `readonly` **SettlementProof**: readonly \[\{ `name`: `"agentId"`; `type`: `"uint256"`; \}, \{ `name`: `"payer"`; `type`: `"address"`; \}, \{ `name`: `"asset"`; `type`: `"address"`; \}, \{ `name`: `"amount"`; `type`: `"uint256"`; \}, \{ `name`: `"rail"`; `type`: `"string"`; \}, \{ `name`: `"taskRef"`; `type`: `"bytes32"`; \}, \{ `name`: `"settlementRef"`; `type`: `"bytes32"`; \}, \{ `name`: `"settledAt"`; `type`: `"uint64"`; \}\]

***

### SettlementProofMessage

#### Properties

##### agentId

> **agentId**: `bigint`

##### amount

> **amount**: `bigint`

##### asset

> **asset**: `` `0x${string}` ``

##### payer

> **payer**: `` `0x${string}` ``

##### rail

> **rail**: `string`

##### settledAt

> **settledAt**: `bigint`

##### settlementRef

> **settlementRef**: `` `0x${string}` ``

##### taskRef

> **taskRef**: `` `0x${string}` ``

***

### SubmitSettlementInput

#### Properties

##### agentId

> **agentId**: `number`

##### amountWei?

> `optional` **amountWei?**: `string`

##### chain

> **chain**: [`SettlementChain`](#settlementchain)

##### deadline

> **deadline**: `number`

请求有效期（unix 秒），网关侧护栏，不进合约结构体。

##### metadata?

> `optional` **metadata?**: `Record`\<`string`, `unknown`\>

##### payer

> **payer**: `string`

##### payerSignature

> **payerSignature**: `` `0x${string}` ``

##### reference

> **reference**: `string`

***

### SubmitSettlementResult

#### Properties

##### agentId

> **agentId**: `number`

##### amountWei

> **amountWei**: `string`

##### chain

> **chain**: [`SettlementChain`](#settlementchain)

##### idempotent

> **idempotent**: `boolean`

##### payer

> **payer**: `string`

##### reference

> **reference**: `string`

##### status

> **status**: `string`

##### txHash

> **txHash**: `string` \| `null`

***

### SubmitSubscriptionSettlementInput

#### Properties

##### agentId

> **agentId**: `number`

##### chain

> **chain**: [`SettlementChain`](#settlementchain)

##### subscriber

> **subscriber**: `string`

订阅的链上付款方；AA 自动续订场景为智能账户地址。

***

### SubscriptionSettlementResult

#### Properties

##### ok

> **ok**: `boolean`

##### reason?

> `optional` **reason?**: `string`

##### status

> **status**: [`SubscriptionSettlementStatus`](#subscriptionsettlementstatus)

##### subscriptionId?

> `optional` **subscriptionId?**: `number`

##### txHash?

> `optional` **txHash?**: `string`

## Type Aliases

### ReputationFlavor

> **ReputationFlavor** = `"legacy"` \| `"standard"`

***

### SettlementChain

> **SettlementChain** = `"bsc"` \| `"ethereum"` \| `"base"` \| `"sepolia"`

***

### SettlementRail

> **SettlementRail** = `"erc8183"` \| `"milestone"` \| `"x402"` \| `"sessionKey"`

结算 rail 命名空间；用于推导 `settlementRef`。
`sessionKey` 为历史 rail：2026-11-08 AA 下线后不再产生新记录，保留用于复核历史回执。

***

### SubscriptionSettlementStatus

> **SubscriptionSettlementStatus** = `"recorded"` \| `"already_recorded"` \| `"no_subscription"` \| `"cancelled"` \| `"not_configured"` \| `"writer_not_configured"` \| `"failed"`

## Variables

### REPUTATION\_VERSION

> `const` **REPUTATION\_VERSION**: `"0.2.0"` = `'0.2.0'`

***

### SETTLEMENT\_PROOF\_DOMAIN\_NAME

> `const` **SETTLEMENT\_PROOF\_DOMAIN\_NAME**: `"ActoraPaymentSettlement"` = `'ActoraPaymentSettlement'`

***

### SETTLEMENT\_PROOF\_DOMAIN\_VERSION

> `const` **SETTLEMENT\_PROOF\_DOMAIN\_VERSION**: `"1"` = `'1'`

***

### SETTLEMENT\_PROOF\_TYPES

> `const` **SETTLEMENT\_PROOF\_TYPES**: `object`

与合约 / 网关逐字一致的 EIP-712 结构体定义。

#### Type Declaration

##### SettlementProof

> `readonly` **SettlementProof**: readonly \[\{ `name`: `"agentId"`; `type`: `"uint256"`; \}, \{ `name`: `"payer"`; `type`: `"address"`; \}, \{ `name`: `"asset"`; `type`: `"address"`; \}, \{ `name`: `"amount"`; `type`: `"uint256"`; \}, \{ `name`: `"rail"`; `type`: `"string"`; \}, \{ `name`: `"taskRef"`; `type`: `"bytes32"`; \}, \{ `name`: `"settlementRef"`; `type`: `"bytes32"`; \}, \{ `name`: `"settledAt"`; `type`: `"uint64"`; \}\]

## Functions

### deriveSettlementRef()

> **deriveSettlementRef**(`rail`, `ref`, `milestoneIndex?`): `` `0x${string}` ``

单笔结算的幂等键（信誉按 settlementRef 去重）。约定：
  * `erc8183`   —— `bytes32(uint256(jobId))`，保持 Erc8183Verifier 既有约定；
  * `milestone` —— `keccak256(utf8(`${jobId}:${milestoneIndex}`))`；
  * `x402`      —— `keccak256(utf8(txHash))`；
  * `sessionKey`—— `keccak256(utf8(`${subscriptionId}:${period}`))`。

#### Parameters

##### rail

[`SettlementRail`](#settlementrail)

##### ref

`string`

##### milestoneIndex?

`number` = `0`

#### Returns

`` `0x${string}` ``

***

### deriveTaskRef()

> **deriveTaskRef**(`jobId`): `` `0x${string}` ``

同一 job 下所有结算的聚合键（信誉按 taskRef 汇总）。
与网关 `jobs.id` 对应：`taskRef = keccak256(utf8(jobId))`。

#### Parameters

##### jobId

`string`

#### Returns

`` `0x${string}` ``

***

### getSettlementDomain()

> **getSettlementDomain**(`baseUrl`, `chain`, `accessToken?`): `Promise`\<[`SettlementDomainResponse`](#settlementdomainresponse)\>

读取某链的 EIP-712 结算域（GET /api/v1/reputation/settlement-domain/:chain）。
客户端不应硬编码 verifyingContract —— Oracle 可能按链升级。

#### Parameters

##### baseUrl

`string`

##### chain

[`SettlementChain`](#settlementchain)

##### accessToken?

`string`

#### Returns

`Promise`\<[`SettlementDomainResponse`](#settlementdomainresponse)\>

***

### signSettlementProof()

> **signSettlementProof**(`params`): `Promise`\<`` `0x${string}` ``\>

付款方对一笔结算记录做 EIP-712 签名（域请先经 getSettlementDomain 获取）。

#### Parameters

##### params

###### account?

`Account`

###### domain

[`SettlementDomain`](#settlementdomain)

###### message

[`SettlementProofMessage`](#settlementproofmessage)

###### wallet

\{ \}

#### Returns

`Promise`\<`` `0x${string}` ``\>

***

### submitSettlement()

> **submitSettlement**(`baseUrl`, `input`, `accessToken?`): `Promise`\<[`SubmitSettlementResult`](#submitsettlementresult)\>

提交 EOA 签名的结算（POST /api/v1/reputation/submit-settlement）。

#### Parameters

##### baseUrl

`string`

##### input

[`SubmitSettlementInput`](#submitsettlementinput)

##### accessToken?

`string`

#### Returns

`Promise`\<[`SubmitSettlementResult`](#submitsettlementresult)\>

***

### submitSubscriptionSettlement()

> **submitSubscriptionSettlement**(`baseUrl`, `input`, `accessToken?`): `Promise`\<[`SubscriptionSettlementResult`](#subscriptionsettlementresult)\>

提交链上订阅结算（POST /api/v1/reputation/submit-subscription-settlement）。
免签名：证据为 SubscriptionManager 的公开订阅状态。

#### Parameters

##### baseUrl

`string`

##### input

[`SubmitSubscriptionSettlementInput`](#submitsubscriptionsettlementinput)

##### accessToken?

`string`

#### Returns

`Promise`\<[`SubscriptionSettlementResult`](#subscriptionsettlementresult)\>
