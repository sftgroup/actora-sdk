[**@actora/sdk**](index.md)

***

[@actora/sdk](index.md) / events

# events

## Interfaces

### ActoraChainEvent

#### Properties

##### args

> **args**: `Record`\<`string`, `unknown`\>

##### txHash

> **txHash**: `` `0x${string}` ``

##### type

> **type**: [`ActoraEventType`](#actoraeventtype)

***

### EventListenerOptions

#### Properties

##### events

> **events**: [`ActoraEventType`](#actoraeventtype)[]

##### fromBlock?

> `optional` **fromBlock?**: `number`

Start listening from this block (default: latest).

##### identityRegistryAddress?

> `optional` **identityRegistryAddress?**: `` `0x${string}` ``

IdentityRegistry address (emits Transfer / AgentRegistered).

##### onEvent

> **onEvent**: (`event`) => `void`

###### Parameters

###### event

[`ActoraChainEvent`](#actorachainevent)

###### Returns

`void`

##### pollingInterval?

> `optional` **pollingInterval?**: `number`

Polling interval in ms (default: 4000).

##### subscriptionManagerAddress?

> `optional` **subscriptionManagerAddress?**: `` `0x${string}` ``

SubscriptionManager address (emits PlanCreated / Subscribed).

## Type Aliases

### ActoraEventType

> **ActoraEventType** = `"Transfer"` \| `"AgentRegistered"` \| `"Registered"` \| `"PlanCreated"` \| `"SubscriptionCreated"`

## Functions

### subscribeToEvents()

> **subscribeToEvents**(`publicClient`, `options`): `Promise`\<() => `void`\>

Subscribe to Actora contract events and receive a normalized callback.

#### Parameters

##### publicClient

\{ \}

##### options

[`EventListenerOptions`](#eventlisteneroptions)

#### Returns

`Promise`\<() => `void`\>

A function that unsubscribes from all watched events.
