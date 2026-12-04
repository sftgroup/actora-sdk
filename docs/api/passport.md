[**@actora/sdk**](index.md)

***

[@actora/sdk](index.md) / passport

# passport

## Classes

### PassportApiError

#### Extends

- `Error`

#### Constructors

##### Constructor

> **new PassportApiError**(`code`, `status`, `message?`): [`PassportApiError`](#passportapierror)

###### Parameters

###### code

`string`

###### status

`number`

###### message?

`string`

###### Returns

[`PassportApiError`](#passportapierror)

###### Overrides

`Error.constructor`

#### Properties

##### code

> `readonly` **code**: `string`

##### status

> `readonly` **status**: `number`

***

### PassportClient

#### Constructors

##### Constructor

> **new PassportClient**(`opts`): [`PassportClient`](#passportclient)

###### Parameters

###### opts

[`PassportClientOptions`](#passportclientoptions)

###### Returns

[`PassportClient`](#passportclient)

#### Methods

##### createWebhook()

> **createWebhook**(`input`): `Promise`\<[`CreateWebhookResult`](#createwebhookresult)\>

###### Parameters

###### input

[`CreateWebhookInput`](#createwebhookinput)

###### Returns

`Promise`\<[`CreateWebhookResult`](#createwebhookresult)\>

##### getAgent()

> **getAgent**(`agentId`, `chain?`): `Promise`\<[`AgentPassport`](#agentpassport)\>

`chain` 缺省时由网关跨链解析（central → bsc → ethereum → base）。

###### Parameters

###### agentId

`number`

###### chain?

`string`

###### Returns

`Promise`\<[`AgentPassport`](#agentpassport)\>

##### getPayout()

> **getPayout**(`chain`, `agentId`): `Promise`\<[`AgentPayout`](#agentpayout)\>

###### Parameters

###### chain

[`PassportChain`](#passportchain)

###### agentId

`number`

###### Returns

`Promise`\<[`AgentPayout`](#agentpayout)\>

##### getPublishPlan()

> **getPublishPlan**(`chain`, `agentId`): `Promise`\<[`PublishPlan`](#publishplan)\>

各平台物料；`blocked` 的条目带 `reason`（不发外部请求）。

###### Parameters

###### chain

[`PassportChain`](#passportchain)

###### agentId

`number`

###### Returns

`Promise`\<[`PublishPlan`](#publishplan)\>

##### getReceipt()

> **getReceipt**(`receiptId`): `Promise`\<[`ReceiptDetail`](#receiptdetail)\>

单张回执 + 平台验签结果（公开）。

###### Parameters

###### receiptId

`string`

###### Returns

`Promise`\<[`ReceiptDetail`](#receiptdetail)\>

##### listReceipts()

> **listReceipts**(`filter`): `Promise`\<[`Receipt`](#receipt)[]\>

回执列表：`chain` / `agentId` / `subject` 至少给一个，否则网关 400。

###### Parameters

###### filter

[`ListReceiptsFilter`](#listreceiptsfilter)

###### Returns

`Promise`\<[`Receipt`](#receipt)[]\>

##### listWebhooks()

> **listWebhooks**(): `Promise`\<[`WebhookEndpoint`](#webhookendpoint)[]\>

###### Returns

`Promise`\<[`WebhookEndpoint`](#webhookendpoint)[]\>

##### revokeWebhook()

> **revokeWebhook**(`id`): `Promise`\<`void`\>

###### Parameters

###### id

`string`

###### Returns

`Promise`\<`void`\>

##### setPayout()

> **setPayout**(`chain`, `agentId`, `payoutAddress`): `Promise`\<[`AgentPayout`](#agentpayout)\>

设置 / 清除收款地址（仅 owner）。

###### Parameters

###### chain

[`PassportChain`](#passportchain)

###### agentId

`number`

###### payoutAddress

`string` \| `null`

null = 撤回收款意图，此后该 agent 不再生成 402。

###### Returns

`Promise`\<[`AgentPayout`](#agentpayout)\>

## Interfaces

### AgentEndpointSnapshot

#### Properties

##### id

> **id**: `number`

##### isPrimary

> **isPrimary**: `boolean`

##### kind

> **kind**: [`EndpointKind`](#endpointkind)

##### probedAt

> **probedAt**: `string` \| `null`

##### probeResult

> **probeResult**: `unknown`

##### protocolVersion

> **protocolVersion**: `string`

##### retryAfter

> **retryAfter**: `string` \| `null`

##### status

> **status**: [`EndpointStatus`](#endpointstatus)

##### url

> **url**: `string`

***

### AgentPassport

#### Properties

##### capabilities

> **capabilities**: `string`[]

##### chain

> **chain**: `string`

##### description

> **description**: `string`

##### endpoints

> **endpoints**: [`AgentEndpointSnapshot`](#agentendpointsnapshot)[]

##### id

> **id**: `number`

##### name

> **name**: `string`

##### owner

> **owner**: `string`

##### reputation

> **reputation**: [`AgentReputationBucket`](#agentreputationbucket) \| `null`

##### spec

> **spec**: [`AgentSpecSnapshot`](#agentspecsnapshot) \| `null`

##### tags

> **tags**: `string`[]

***

### AgentPayout

#### Properties

##### agentId

> **agentId**: `number`

##### chain

> **chain**: `string`

##### payoutAddress

> **payoutAddress**: `string` \| `null`

null = 未配置或已撤回收款意图。

##### payTo

> **payTo**: `string` \| `null`

##### source

> **source**: [`PayoutSource`](#payoutsource)

***

### AgentReputationBucket

声誉三态：verified（观测充分）/ limited（有观测但不足）/ unobserved（无观测）。

#### Properties

##### avgLatencyMs

> **avgLatencyMs**: `number` \| `null`

##### computedAt

> **computedAt**: `string` \| `null`

##### errorCount

> **errorCount**: `number`

##### feedbackCount

> **feedbackCount**: `number`

##### lastActivityAt

> **lastActivityAt**: `string` \| `null`

##### observationCount

> **observationCount**: `number`

##### okCount

> **okCount**: `number`

##### receiptCount

> **receiptCount**: `number`

##### settlementCount

> **settlementCount**: `number`

##### state

> **state**: `"verified"` \| `"limited"` \| `"unobserved"`

##### successRate

> **successRate**: `number` \| `null`

无回执时为 null（不是 0）。

***

### AgentSpecSnapshot

#### Properties

##### capabilities

> **capabilities**: `string`[]

##### card

> **card**: `Record`\<`string`, `unknown`\>

##### category

> **category**: `string`

##### description

> **description**: `string`

##### name

> **name**: `string`

##### origin

> **origin**: `"derived"` \| `"declared"`

derived = 链上派生；declared = 开发者显式声明（派生刷新不会覆盖）。

##### skills

> **skills**: `unknown`[]

##### specVersion

> **specVersion**: `string`

##### tags

> **tags**: `string`[]

##### updatedAt

> **updatedAt**: `string` \| `null`

***

### CreateWebhookInput

#### Properties

##### agentId?

> `optional` **agentId?**: `number` \| `null`

##### chain?

> `optional` **chain?**: `string`

##### events?

> `optional` **events?**: [`WebhookEvent`](#webhookevent)[]

##### url

> **url**: `string`

***

### CreateWebhookResult

创建响应：secret 只出现这一次。

#### Properties

##### endpoint

> **endpoint**: [`WebhookEndpoint`](#webhookendpoint)

##### note

> **note**: `string`

##### secret

> **secret**: `string`

***

### ListReceiptsFilter

#### Properties

##### agentId?

> `optional` **agentId?**: `number`

##### before?

> `optional` **before?**: `string`

游标：返回早于该时间的回执。

##### chain?

> `optional` **chain?**: `string`

##### limit?

> `optional` **limit?**: `number`

默认 20，上限 100。

##### subject?

> `optional` **subject?**: `string`

***

### PassportClientOptions

#### Properties

##### accessToken?

> `optional` **accessToken?**: `string`

注册用户 JWT（Authorization: Bearer）—— 收款地址写操作与 Webhook 管理需要。

##### apiKey?

> `optional` **apiKey?**: `string`

租户 API Key（X-Api-Key）—— 与 accessToken 二选一。

##### baseUrl

> **baseUrl**: `string`

Actora Gateway 基础 URL，例如 https://actora.codes。

***

### PublishPlan

#### Properties

##### agent

> **agent**: `object`

###### description

> **description**: `string`

###### name

> **name**: `string`

###### origin

> **origin**: `string`

###### owner

> **owner**: `string`

###### tags

> **tags**: `string`[]

##### agentId

> **agentId**: `number`

##### card

> **card**: `Record`\<`string`, `unknown`\>

##### chain

> **chain**: `string`

##### generatedAt

> **generatedAt**: `string`

##### targets

> **targets**: [`PublishTarget`](#publishtarget)[]

***

### PublishTarget

#### Properties

##### artifact

> **artifact**: `Record`\<`string`, `unknown`\>

##### id

> **id**: [`PublishTargetId`](#publishtargetid-1)

##### label

> **label**: `string`

##### mode

> **mode**: [`PublishMode`](#publishmode)

##### notes

> **notes**: `string`

##### reason?

> `optional` **reason?**: [`PublishBlockedReason`](#publishblockedreason)

##### status

> **status**: [`PublishStatus`](#publishstatus)

***

### Receipt

#### Properties

##### agentId

> **agentId**: `number`

##### amountWei

> **amountWei**: `string`

##### chain

> **chain**: `string`

##### issuedAt

> **issuedAt**: `string`

##### issuer

> **issuer**: `string`

##### kind

> **kind**: [`ReceiptKind`](#receiptkind-1)

##### latencyMs

> **latencyMs**: `number` \| `null`

##### meta

> **meta**: `Record`\<`string`, `unknown`\>

##### payTo

> **payTo**: `string`

##### rail

> **rail**: [`ReceiptRail`](#receiptrail-1)

##### receiptId

> **receiptId**: `string`

##### reference

> **reference**: `string`

##### requestHash

> **requestHash**: `string`

##### responseHash

> **responseHash**: `string`

##### signature

> **signature**: `string`

##### signed

> **signed**: `boolean`

是否带平台签名（未配置签名密钥时为 false）。

##### status

> **status**: [`ReceiptStatus`](#receiptstatus-1)

##### subject

> **subject**: `string`

***

### ReceiptDetail

#### Properties

##### receipt

> **receipt**: [`Receipt`](#receipt)

##### verification

> **verification**: [`ReceiptVerification`](#receiptverification)

***

### ReceiptVerification

#### Properties

##### reason?

> `optional` **reason?**: [`ReceiptVerifyReason`](#receiptverifyreason)

##### valid

> **valid**: `boolean`

***

### WebhookEndpoint

#### Properties

##### active

> **active**: `boolean`

##### agentId

> **agentId**: `number` \| `null`

##### chain

> **chain**: `string`

##### createdAt

> **createdAt**: `string`

##### events

> **events**: `string`[]

##### failureCount

> **failureCount**: `number`

##### id

> **id**: `string`

##### lastError

> **lastError**: `string`

##### lastSuccessAt

> **lastSuccessAt**: `string` \| `null`

##### owner

> **owner**: `string`

##### url

> **url**: `string`

## Type Aliases

### EndpointKind

> **EndpointKind** = `"a2a"` \| `"mcp"` \| `"openapi"` \| `"x402"`

***

### EndpointStatus

> **EndpointStatus** = `"pending"` \| `"live"` \| `"failed"` \| `"delisted"`

***

### PassportChain

> **PassportChain** = `"central"` \| `"bsc"` \| `"ethereum"` \| `"base"`

***

### PayoutSource

> **PayoutSource** = `"configured"` \| `"owner"` \| `"platform"` \| `null`

***

### PublishBlockedReason

> **PublishBlockedReason** = `"NO_A2A_ENDPOINT"` \| `"NO_MCP_ENDPOINT"` \| `"NO_PAYOUT_ADDRESS"`

***

### PublishMode

> **PublishMode** = `"auto"` \| `"manual"`

***

### PublishStatus

> **PublishStatus** = `"ready"` \| `"blocked"`

***

### PublishTargetId

> **PublishTargetId** = `"a2a"` \| `"mcp"` \| `"cursor"` \| `"x402"` \| `"openai"` \| `"claude"` \| `"virtuals"`

***

### ReceiptKind

> **ReceiptKind** = `"run"` \| `"task"` \| `"a2a"`

***

### ReceiptRail

> **ReceiptRail** = `"none"` \| `"owner"` \| `"entitlement"` \| `"subscription"` \| `"per_call"`

***

### ReceiptStatus

> **ReceiptStatus** = `"ok"` \| `"error"`

***

### ReceiptVerifyReason

> **ReceiptVerifyReason** = `"unsigned"` \| `"hash-mismatch"` \| `"bad-signature"` \| `"signer-mismatch"`

***

### WebhookEvent

> **WebhookEvent** = `"receipt.created"` \| `"endpoint.down"` \| `"endpoint.recovered"` \| `"*"`
