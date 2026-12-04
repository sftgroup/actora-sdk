[**@actora/sdk**](index.md)

***

[@actora/sdk](index.md) / memory

# memory

## Interfaces

### MemoryConfig

#### Properties

##### enabled

> **enabled**: `boolean`

Enable/disable memory (default false)

##### provider

> **provider**: [`MemoryProvider`](#memoryprovider)

MemoryProvider implementation

##### recallLimit?

> `optional` **recallLimit?**: `number`

Max facts to recall (default 5)

##### storeOnSessionEnd?

> `optional` **storeOnSessionEnd?**: `boolean`

Store facts on session end (default true)

***

### MemoryFact

#### Properties

##### createdAt

> **createdAt**: `string`

##### fact

> **fact**: `string`

##### score

> **score**: `number`

***

### MemoryProvider

#### Methods

##### recall()

> **recall**(`params`): `Promise`\<[`MemoryFact`](#memoryfact)[]\>

Recall relevant facts for the current conversation. Called on session start.

###### Parameters

###### params

###### agentId

`number`

###### limit?

`number`

###### query

`string`

###### subscriberAddress

`string`

###### Returns

`Promise`\<[`MemoryFact`](#memoryfact)[]\>

##### store()

> **store**(`params`): `Promise`\<`void`\>

Store a fact extracted from conversation. Called on session end.

###### Parameters

###### params

###### agentId

`number`

###### fact

`string`

###### metadata?

`Record`\<`string`, `string`\>

###### subscriberAddress

`string`

###### Returns

`Promise`\<`void`\>
