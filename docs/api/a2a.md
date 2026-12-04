[**@actora/sdk**](index.md)

***

[@actora/sdk](index.md) / a2a

# a2a

## Classes

### A2AProtocol

#### Constructors

##### Constructor

> **new A2AProtocol**(`config`): [`A2AProtocol`](#a2aprotocol)

###### Parameters

###### config

[`A2AConfig`](#a2aconfig)

###### Returns

[`A2AProtocol`](#a2aprotocol)

#### Methods

##### completeTask()

> **completeTask**(`taskId`, `output`, `status?`): `Promise`\<`` `0x${string}` ``\>

###### Parameters

###### taskId

`number`

###### output

`unknown`

###### status?

`number` = `3`

###### Returns

`Promise`\<`` `0x${string}` ``\>

##### createAgentCard()

> **createAgentCard**(`agentId`, `card`): `Promise`\<\{ `cardId`: `number`; `txHash`: `` `0x${string}` ``; \}\>

###### Parameters

###### agentId

`number`

###### card

###### authMethod?

`string`

###### capabilities

`string`[]

###### cardURI?

`string`

###### commProtocol?

`string`

###### description

`string`

###### name

`string`

###### supportedTasks

`string`[]

###### version

`string`

###### Returns

`Promise`\<\{ `cardId`: `number`; `txHash`: `` `0x${string}` ``; \}\>

##### createTask()

> **createTask**(`agentId`, `taskType`, `input`): `Promise`\<\{ `taskId`: `number`; `txHash`: `` `0x${string}` ``; \}\>

###### Parameters

###### agentId

`number`

###### taskType

`string`

###### input

`string` \| `Record`\<`string`, `unknown`\>

###### Returns

`Promise`\<\{ `taskId`: `number`; `txHash`: `` `0x${string}` ``; \}\>

##### getAddress()

> **getAddress**(): `Promise`\<`` `0x${string}` ``\>

###### Returns

`Promise`\<`` `0x${string}` ``\>

##### getAgentCard()

> **getAgentCard**(`agentId`): `Promise`\<[`A2AAgentCard`](core.md#a2aagentcard) \| `null`\>

###### Parameters

###### agentId

`number`

###### Returns

`Promise`\<[`A2AAgentCard`](core.md#a2aagentcard) \| `null`\>

##### getAgentTasks()

> **getAgentTasks**(`agentId`): `Promise`\<[`A2ATask`](core.md#a2atask)[]\>

###### Parameters

###### agentId

`number`

###### Returns

`Promise`\<[`A2ATask`](core.md#a2atask)[]\>

##### getTask()

> **getTask**(`taskId`): `Promise`\<[`A2ATask`](core.md#a2atask) \| `null`\>

###### Parameters

###### taskId

`number`

###### Returns

`Promise`\<[`A2ATask`](core.md#a2atask) \| `null`\>

##### getUserTasks()

> **getUserTasks**(`user`): `Promise`\<`number`[]\>

###### Parameters

###### user

`` `0x${string}` ``

###### Returns

`Promise`\<`number`[]\>

## Interfaces

### A2AConfig

#### Properties

##### contractAddress

> **contractAddress**: `` `0x${string}` ``

##### publicClient

> **publicClient**: `object`

##### walletClient

> **walletClient**: `object`

## Variables

### A2A\_VERSION

> `const` **A2A\_VERSION**: `"0.1.0"` = `'0.1.0'`
