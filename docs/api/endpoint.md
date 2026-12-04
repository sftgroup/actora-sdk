[**@actora/sdk**](index.md)

***

[@actora/sdk](index.md) / endpoint

# endpoint

## Classes

### GatewayEndpointClient

现行 gateway 后端的 Agent 端点读客户端（**默认通路**）。

读取 `GET /api/v1/agents/:id?chain=` 返回的 `endpoints`（DB `agent_endpoints`），
与 MCP 的 `actora_endpoint_*` 工具同源。链上 MultiEndpointRegistry 仅在自托管
显式部署时作为 override（见 [MultiEndpointClient](#multiendpointclient)）。

#### Constructors

##### Constructor

> **new GatewayEndpointClient**(`opts`): [`GatewayEndpointClient`](#gatewayendpointclient)

###### Parameters

###### opts

[`GatewayEndpointClientOptions`](#gatewayendpointclientoptions)

###### Returns

[`GatewayEndpointClient`](#gatewayendpointclient)

#### Methods

##### getActiveEndpoints()

> **getActiveEndpoints**(`agentId`, `chain?`): `Promise`\<[`AgentEndpointSnapshot`](passport.md#agentendpointsnapshot)[]\>

仅返回探活为 live 的端点。

###### Parameters

###### agentId

`number`

###### chain?

`string`

###### Returns

`Promise`\<[`AgentEndpointSnapshot`](passport.md#agentendpointsnapshot)[]\>

##### getAllEndpoints()

> **getAllEndpoints**(`agentId`, `chain?`): `Promise`\<[`AgentEndpointSnapshot`](passport.md#agentendpointsnapshot)[]\>

全部端点（含各探活状态）。

###### Parameters

###### agentId

`number`

###### chain?

`string`

###### Returns

`Promise`\<[`AgentEndpointSnapshot`](passport.md#agentendpointsnapshot)[]\>

##### getBestMCPUrl()

> **getBestMCPUrl**(`agentId`, `chain?`): `Promise`\<`string` \| `null`\>

优先返回 live 的 MCP 端点 URL；没有则返回 null。

###### Parameters

###### agentId

`number`

###### chain?

`string`

###### Returns

`Promise`\<`string` \| `null`\>

***

### MultiEndpointClient

#### Constructors

##### Constructor

> **new MultiEndpointClient**(`config`, `publicClient?`): [`MultiEndpointClient`](#multiendpointclient)

###### Parameters

###### config

[`MultiEndpointConfig`](#multiendpointconfig)

###### publicClient?

\{ \}

###### Returns

[`MultiEndpointClient`](#multiendpointclient)

#### Methods

##### getActiveEndpoints()

> **getActiveEndpoints**(`agentId`): `Promise`\<[`EndpointRecord`](#endpointrecord)[]\>

###### Parameters

###### agentId

`bigint`

###### Returns

`Promise`\<[`EndpointRecord`](#endpointrecord)[]\>

##### getAllEndpoints()

> **getAllEndpoints**(`agentId`): `Promise`\<[`EndpointRecord`](#endpointrecord)[]\>

###### Parameters

###### agentId

`bigint`

###### Returns

`Promise`\<[`EndpointRecord`](#endpointrecord)[]\>

##### getBestMCPUrl()

> **getBestMCPUrl**(`agentId`): `Promise`\<`string` \| `null`\>

Pick any active endpoint URL — for MCP connector

###### Parameters

###### agentId

`bigint`

###### Returns

`Promise`\<`string` \| `null`\>

##### getEndpoint()

> **getEndpoint**(`endpointId`): `Promise`\<[`EndpointRecord`](#endpointrecord)\>

###### Parameters

###### endpointId

`bigint`

###### Returns

`Promise`\<[`EndpointRecord`](#endpointrecord)\>

##### getStats()

> **getStats**(`agentId`): `Promise`\<\[`bigint`, `bigint`, `bigint`, `bigint`, `bigint`\]\>

###### Parameters

###### agentId

`bigint`

###### Returns

`Promise`\<\[`bigint`, `bigint`, `bigint`, `bigint`, `bigint`\]\>

##### pickBestEndpoint()

> **pickBestEndpoint**(`agentId`): `Promise`\<[`EndpointRecord`](#endpointrecord) \| `null`\>

Pick best active endpoint for the agent — prefer HTTP, take first active

###### Parameters

###### agentId

`bigint`

###### Returns

`Promise`\<[`EndpointRecord`](#endpointrecord) \| `null`\>

##### setPublicClient()

> **setPublicClient**(`client`): `void`

###### Parameters

###### client

\{ \}

###### Returns

`void`

## Interfaces

### EndpointRecord

#### Properties

##### agentId

> **agentId**: `bigint`

##### createdAt

> **createdAt**: `bigint`

##### createdBy

> **createdBy**: `` `0x${string}` ``

##### description

> **description**: `string`

##### endpointId

> **endpointId**: `bigint`

##### endpointType

> **endpointType**: `string`

##### isActive

> **isActive**: `boolean`

##### name

> **name**: `string`

##### protocol

> **protocol**: `string`

##### updatedAt

> **updatedAt**: `bigint`

##### url

> **url**: `string`

***

### GatewayEndpointClientOptions

#### Properties

##### accessToken?

> `optional` **accessToken?**: `string`

可选：注册用户 JWT（公开读通常不需要）。

##### apiKey?

> `optional` **apiKey?**: `string`

可选：租户 API Key（与 accessToken 二选一）。

##### baseUrl

> **baseUrl**: `string`

Actora Gateway 基础 URL，例如 https://actora.codes。

***

### MultiEndpointConfig

#### Properties

##### address

> **address**: `` `0x${string}` ``
