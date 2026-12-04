[**@actora/sdk**](index.md)

***

[@actora/sdk](index.md) / central

# central

## Classes

### CentralAgentClient

中心化 Agent 客户端：公开只读（查询/订阅状态/我的订阅）+ 鉴权管理（发布/更新/下架/计划）。

#### Constructors

##### Constructor

> **new CentralAgentClient**(`opts`): [`CentralAgentClient`](#centralagentclient)

###### Parameters

###### opts

[`CentralAgentClientOptions`](#centralagentclientoptions)

###### Returns

[`CentralAgentClient`](#centralagentclient)

#### Methods

##### activate()

> **activate**(`agentId`): `Promise`\<\{ `agent`: [`CentralAgentSummary`](#centralagentsummary); \}\>

上架中心化 Agent（重新启用）。

###### Parameters

###### agentId

`number`

###### Returns

`Promise`\<\{ `agent`: [`CentralAgentSummary`](#centralagentsummary); \}\>

##### checkSubscription()

> **checkSubscription**(`subscriber`, `agentId`): `Promise`\<\{ `active`: `boolean`; `agentId`: `number`; `chain`: `string`; `subscriber`: `string`; \}\>

订阅状态检查（公开）：resolveAccess 链下优先——中心化 Agent（负 ID）无链上
代币，访问记录在 fiat_subscriptions（x402 通道），由网关判定是否放行。

###### Parameters

###### subscriber

`string`

###### agentId

`number`

###### Returns

`Promise`\<\{ `active`: `boolean`; `agentId`: `number`; `chain`: `string`; `subscriber`: `string`; \}\>

##### create()

> **create**(`input`): `Promise`\<\{ `agent`: [`CentralAgentSummary`](#centralagentsummary); \}\>

发布中心化 Agent（POST /api/v1/agents/central）。owner = 鉴权主体：
JWT → 注册用户钱包；租户 Key → partner-<slug>（平台自身名下，适合「平台为市场建 Agent」）。
默认附带一个月度计划（作者可在管理页调整/停用）。

###### Parameters

###### input

[`CreateCentralAgentInput`](#createcentralagentinput)

###### Returns

`Promise`\<\{ `agent`: [`CentralAgentSummary`](#centralagentsummary); \}\>

##### createPlan()

> **createPlan**(`agentId`, `input`): `Promise`\<\{ `plan`: [`CentralPlanRow`](#centralplanrow); \}\>

添加订阅计划（priceWei 为 wei 十进制字符串）。

###### Parameters

###### agentId

`number`

###### input

[`CreateCentralPlanInput`](#createcentralplaninput)

###### Returns

`Promise`\<\{ `plan`: [`CentralPlanRow`](#centralplanrow); \}\>

##### deactivate()

> **deactivate**(`agentId`): `Promise`\<\{ `success`: `boolean`; \}\>

下架中心化 Agent（软删除 is_active=false，订阅访问随之失效）。

###### Parameters

###### agentId

`number`

###### Returns

`Promise`\<\{ `success`: `boolean`; \}\>

##### deactivatePlan()

> **deactivatePlan**(`agentId`, `planId`): `Promise`\<\{ `success`: `boolean`; \}\>

停用订阅计划（订阅访问随之失效）。

###### Parameters

###### agentId

`number`

###### planId

`number`

###### Returns

`Promise`\<\{ `success`: `boolean`; \}\>

##### get()

> **get**(`agentId`): `Promise`\<[`CentralAgentSummary`](#centralagentsummary)\>

查询单个中心化 Agent 详情（公开），含订阅计划（subscriptionPlans，
与链上同一结构，可直接喂给 SubscriptionPayments.pay({ planId, priceWei, period })）。

###### Parameters

###### agentId

`number`

###### Returns

`Promise`\<[`CentralAgentSummary`](#centralagentsummary)\>

##### list()

> **list**(`filters?`): `Promise`\<\{ `agents`: [`CentralAgentSummary`](#centralagentsummary)[]; `page`: `number`; `pageSize`: `number`; `total`: `number`; \}\>

查询中心化 Agent 列表（公开）。固定 source='central'，
与链上 Agent 天然隔离；page/pageSize 分页（网关默认 pageSize=50，上限 100）。

###### Parameters

###### filters?

[`CentralAgentListFilters`](#centralagentlistfilters) = `{}`

###### Returns

`Promise`\<\{ `agents`: [`CentralAgentSummary`](#centralagentsummary)[]; `page`: `number`; `pageSize`: `number`; `total`: `number`; \}\>

##### listMine()

> **listMine**(): `Promise`\<\{ `agents`: [`CentralAgentSummary`](#centralagentsummary)[]; \}\>

我的中心化 Agent 列表（GET /api/v1/agents/central/mine，含订阅计划）。

###### Returns

`Promise`\<\{ `agents`: [`CentralAgentSummary`](#centralagentsummary)[]; \}\>

##### mySubscriptions()

> **mySubscriptions**(`subscriber`): `Promise`\<\{ `subscriptions`: [`CentralSubscription`](#centralsubscription)[]; \}\>

我的中心化订阅列表（公开，按钱包地址查询链下 fiat_subscriptions）。

###### Parameters

###### subscriber

`string`

###### Returns

`Promise`\<\{ `subscriptions`: [`CentralSubscription`](#centralsubscription)[]; \}\>

##### update()

> **update**(`agentId`, `input`): `Promise`\<\{ `agent`: [`CentralAgentSummary`](#centralagentsummary); \}\>

更新中心化 Agent（PATCH 语义：仅更新提供的字段）。

###### Parameters

###### agentId

`number`

###### input

[`UpdateCentralAgentInput`](#updatecentralagentinput)

###### Returns

`Promise`\<\{ `agent`: [`CentralAgentSummary`](#centralagentsummary); \}\>

## Interfaces

### CentralAgentClientOptions

#### Properties

##### accessToken?

> `optional` **accessToken?**: `string`

可选：注册用户 JWT（Authorization: Bearer）——发布/管理中心化 Agent 时使用。

##### apiKey?

> `optional` **apiKey?**: `string`

可选：租户 API Key（X-Api-Key）——发布/管理中心化 Agent 时使用（owner=partner-<slug>）。

##### baseUrl

> **baseUrl**: `string`

Actora Gateway 基础 URL，例如 https://actora.codes。

***

### CentralAgentListFilters

#### Properties

##### activeOnly?

> `optional` **activeOnly?**: `boolean`

##### category?

> `optional` **category?**: `string`

##### page?

> `optional` **page?**: `number`

##### pageSize?

> `optional` **pageSize?**: `number`

***

### CentralAgentSummary

中心化 Agent 摘要（列表 / 详情响应）。

#### Properties

##### agentCreatedAt?

> `optional` **agentCreatedAt?**: `string`

##### capabilities

> **capabilities**: `string`[]

##### category

> **category**: `string`

##### createdAt?

> `optional` **createdAt?**: `string`

##### description

> **description**: `string`

##### id

> **id**: `number`

##### isActive

> **isActive**: `boolean`

##### name

> **name**: `string`

##### owner

> **owner**: `string`

##### skills

> **skills**: `string`[]

##### source

> **source**: `"central"`

##### subscriptionPlans?

> `optional` **subscriptionPlans?**: [`CentralPlan`](#centralplan)[]

##### syncedAt?

> `optional` **syncedAt?**: `string` \| `null`

##### tags

> **tags**: `string`[]

##### updatedAt?

> `optional` **updatedAt?**: `string`

***

### CentralPlan

中心化 Agent 的订阅计划（与链上 subscriptionPlans 同一响应结构，订阅流程无感）。

#### Properties

##### creator

> **creator**: `string`

##### isActive

> **isActive**: `boolean`

##### payToken

> **payToken**: `"native"`

##### period

> **period**: `string`

订阅周期：day | week | month | year。

##### planId

> **planId**: `number`

##### price

> **price**: `string`

wei，十进制字符串（避免 JS 精度丢失）。

##### trialDays

> **trialDays**: `number`

***

### CentralPlanRow

网关返回的计划行（central_plans）。

#### Properties

##### active

> **active**: `boolean`

##### agentId

> **agentId**: `number`

##### id

> **id**: `number`

##### period

> **period**: `string`

##### priceWei

> **priceWei**: `string`

***

### CentralSubscription

钱包的链下订阅记录（fiat_subscriptions，provider='x402'）。

#### Properties

##### agentId

> **agentId**: `number`

##### amountCents

> **amountCents**: `number` \| `null`

##### createdAt

> **createdAt**: `string`

##### currency

> **currency**: `string` \| `null`

##### expiresAt

> **expiresAt**: `string` \| `null`

##### id

> **id**: `number`

##### period

> **period**: `string` \| `null`

##### planId

> **planId**: `number` \| `null`

##### provider

> **provider**: `string`

##### providerSubId

> **providerSubId**: `string` \| `null`

##### startsAt

> **startsAt**: `string` \| `null`

##### status

> **status**: `string`

##### updatedAt

> **updatedAt**: `string`

***

### CreateCentralAgentInput

发布中心化 Agent 的输入（POST /api/v1/agents/central）。

#### Properties

##### capabilities?

> `optional` **capabilities?**: `string`[]

##### category?

> `optional` **category?**: `string`

##### description?

> `optional` **description?**: `string`

##### name

> **name**: `string`

##### skills?

> `optional` **skills?**: `string`[]

##### tags?

> `optional` **tags?**: `string`[]

***

### CreateCentralPlanInput

添加中心化订阅计划（POST /api/v1/agents/central/:id/plans）。

#### Properties

##### period?

> `optional` **period?**: `string`

周期：day | week | month | year（默认 month）。

##### priceWei

> **priceWei**: `string`

wei 十进制字符串（正数）。

## Type Aliases

### UpdateCentralAgentInput

> **UpdateCentralAgentInput** = `Partial`\<[`CreateCentralAgentInput`](#createcentralagentinput)\> & `object`

更新中心化 Agent 的输入（PATCH 语义：仅更新提供的字段）。

#### Type Declaration

##### isActive?

> `optional` **isActive?**: `boolean`
