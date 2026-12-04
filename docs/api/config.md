[**@actora/sdk**](index.md)

***

[@actora/sdk](index.md) / config

# config

## Classes

### ~~ConfigurationRegistry~~

链上 ConfigurationRegistry 适配器（**override**）。

#### Deprecated

该合约默认不再部署（§188）。配置读写默认走 [GatewayConfigClient](#gatewayconfigclient)
（网关 DB `agent_specs`）。仅当自托管显式部署了 ConfigurationRegistry 时，
才用本类并传入真实合约地址。

#### Constructors

##### Constructor

> **new ConfigurationRegistry**(`opts`): [`ConfigurationRegistry`](#configurationregistry)

###### Parameters

###### opts

[`ConfigRegistryOpts`](#configregistryopts)

###### Returns

[`ConfigurationRegistry`](#configurationregistry)

#### Methods

##### ~~get()~~

> **get**(`key`): `Promise`\<`string`\>

###### Parameters

###### key

`string`

###### Returns

`Promise`\<`string`\>

##### ~~getAll()~~

> **getAll**(): `Promise`\<`Record`\<`string`, `string`\>\>

###### Returns

`Promise`\<`Record`\<`string`, `string`\>\>

##### ~~set()~~

> **set**(`key`, `value`): `Promise`\<`` `0x${string}` ``\>

###### Parameters

###### key

`string`

###### value

`string`

###### Returns

`Promise`\<`` `0x${string}` ``\>

***

### GatewayConfigClient

现行 gateway 后端的 Agent 配置读客户端（**默认通路**）。

读取 `GET /api/v1/agents/:id?chain=` 返回的 `spec` 快照（DB `agent_specs`）。
与退役的链上 ConfigurationRegistry 相比，网关是当前唯一写入且可读的事实源；
链上合约仅在自托管显式部署时作为 override（见 [ConfigurationRegistry](#configurationregistry)）。

#### Constructors

##### Constructor

> **new GatewayConfigClient**(`opts`): [`GatewayConfigClient`](#gatewayconfigclient)

###### Parameters

###### opts

[`GatewayConfigClientOptions`](#gatewayconfigclientoptions)

###### Returns

[`GatewayConfigClient`](#gatewayconfigclient)

#### Methods

##### getSpec()

> **getSpec**(`agentId`, `chain?`): `Promise`\<[`AgentSpecSnapshot`](passport.md#agentspecsnapshot) \| `null`\>

读取 Agent 的 spec 快照；Agent 不存在或尚无 spec 时返回 null。

###### Parameters

###### agentId

`number`

###### chain?

`string`

###### Returns

`Promise`\<[`AgentSpecSnapshot`](passport.md#agentspecsnapshot) \| `null`\>

## Interfaces

### ChainConfig

#### Properties

##### chainId

> **chainId**: `number`

##### contracts

> **contracts**: `object`

###### a2aProtocolRegistry

> **a2aProtocolRegistry**: `` `0x${string}` ``

###### ~~configurationRegistry?~~

> `optional` **configurationRegistry?**: `` `0x${string}` ``

###### Deprecated

退役合约（默认不部署，§188）。配置读写默认走 `GatewayConfigClient`
（网关 DB `agent_specs`）。仅自托管显式部署 ConfigurationRegistry 时，把地址
作为 override 传入；不应再依赖 `KNOWN_CHAINS` 提供该值（恒为未部署）。

###### identityRegistry

> **identityRegistry**: `` `0x${string}` ``

###### ~~multiEndpointRegistry?~~

> `optional` **multiEndpointRegistry?**: `` `0x${string}` ``

###### Deprecated

退役合约（默认不部署，§188）。端点读写默认走 `GatewayEndpointClient`
（网关 DB `agent_endpoints`）。仅自托管显式部署 MultiEndpointRegistry 时作为 override。

###### reputationRegistry

> **reputationRegistry**: `` `0x${string}` ``

###### subscriptionManager

> **subscriptionManager**: `` `0x${string}` ``

##### deployed?

> `optional` **deployed?**: `boolean`

合约是否已部署（false = 预留条目，contracts 为占位地址，部署后填写并置 true）。

##### ipfsGateways

> **ipfsGateways**: `string`[]

##### rpcUrl?

> `optional` **rpcUrl?**: `string`

***

### ConfigRegistryOpts

#### Properties

##### contractAddress

> **contractAddress**: `` `0x${string}` ``

##### publicClient

> **publicClient**: `object`

##### walletClient

> **walletClient**: `object`

***

### GatewayConfigClientOptions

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

## Variables

### CONFIG\_VERSION

> `const` **CONFIG\_VERSION**: `"0.1.0"` = `'0.1.0'`

***

### KNOWN\_CHAINS

> `const` **KNOWN\_CHAINS**: `Record`\<`number`, [`ChainConfig`](#chainconfig)\>

chainId → 链配置（chainId 全部来自链注册表，不在此处重复写数字）。
