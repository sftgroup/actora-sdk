[**@actora/sdk**](index.md)

***

[@actora/sdk](index.md) / llm

# llm

## Classes

### GatewayProvider

#### Implements

- [`LLMProvider`](agent-loop.md#llmprovider-1)

#### Constructors

##### Constructor

> **new GatewayProvider**(`config`): [`GatewayProvider`](#gatewayprovider)

###### Parameters

###### config

[`GatewayProviderConfig`](#gatewayproviderconfig)

###### Returns

[`GatewayProvider`](#gatewayprovider)

#### Accessors

##### model

###### Get Signature

> **get** **model**(): `string` \| `undefined`

Model the provider is configured with (used by AgentLoop when no explicit ctx.model)

###### Returns

`string` \| `undefined`

Default model the provider is configured with — used when the loop has no explicit model

###### Implementation of

[`LLMProvider`](agent-loop.md#llmprovider-1).[`model`](agent-loop.md#model-1)

#### Methods

##### chatStream()

> **chatStream**(`request`, `signal?`): `AsyncGenerator`\<[`ChatStreamEvent`](agent-loop.md#chatstreamevent)\>

###### Parameters

###### request

[`ChatRequest`](agent-loop.md#chatrequest)

###### signal?

`AbortSignal`

###### Returns

`AsyncGenerator`\<[`ChatStreamEvent`](agent-loop.md#chatstreamevent)\>

###### Implementation of

[`LLMProvider`](agent-loop.md#llmprovider-1).[`chatStream`](agent-loop.md#chatstream)

***

### OpenAIProvider

#### Implements

- [`LLMProvider`](agent-loop.md#llmprovider-1)

#### Constructors

##### Constructor

> **new OpenAIProvider**(`config`): [`OpenAIProvider`](#openaiprovider)

###### Parameters

###### config

[`OpenAIProviderConfig`](#openaiproviderconfig)

###### Returns

[`OpenAIProvider`](#openaiprovider)

#### Accessors

##### model

###### Get Signature

> **get** **model**(): `string` \| `undefined`

Model the provider is configured with (used by AgentLoop when no explicit ctx.model)

###### Returns

`string` \| `undefined`

Default model the provider is configured with — used when the loop has no explicit model

###### Implementation of

[`LLMProvider`](agent-loop.md#llmprovider-1).[`model`](agent-loop.md#model-1)

#### Methods

##### chatStream()

> **chatStream**(`request`, `signal?`): `AsyncGenerator`\<[`ChatStreamEvent`](agent-loop.md#chatstreamevent)\>

###### Parameters

###### request

[`ChatRequest`](agent-loop.md#chatrequest)

###### signal?

`AbortSignal`

###### Returns

`AsyncGenerator`\<[`ChatStreamEvent`](agent-loop.md#chatstreamevent)\>

###### Implementation of

[`LLMProvider`](agent-loop.md#llmprovider-1).[`chatStream`](agent-loop.md#chatstream)

## Interfaces

### GatewayProviderConfig

#### Properties

##### accessToken

> **accessToken**: `string`

##### gatewayUrl

> **gatewayUrl**: `string`

##### keySource?

> `optional` **keySource?**: `"platform"` \| `"tenant_owned"`

##### maxTokens?

> `optional` **maxTokens?**: `number`

##### model?

> `optional` **model?**: `string`

##### temperature?

> `optional` **temperature?**: `number`

##### tenantKeyId?

> `optional` **tenantKeyId?**: `string`

##### timeoutMs?

> `optional` **timeoutMs?**: `number`

***

### OpenAIProviderConfig

#### Properties

##### apiKey

> **apiKey**: `string`

##### endpoint?

> `optional` **endpoint?**: `string`

##### maxTokens?

> `optional` **maxTokens?**: `number`

##### model

> **model**: `string`

##### temperature?

> `optional` **temperature?**: `number`

##### timeoutMs?

> `optional` **timeoutMs?**: `number`

***

### ProviderFactoryConfig

#### Properties

##### accessToken?

> `optional` **accessToken?**: `string`

##### apiKey?

> `optional` **apiKey?**: `string`

##### endpoint?

> `optional` **endpoint?**: `string`

##### gatewayUrl?

> `optional` **gatewayUrl?**: `string`

##### keySource?

> `optional` **keySource?**: `"platform"` \| `"tenant_owned"`

##### maxTokens?

> `optional` **maxTokens?**: `number`

##### model?

> `optional` **model?**: `string`

##### temperature?

> `optional` **temperature?**: `number`

##### tenantKeyId?

> `optional` **tenantKeyId?**: `string`

##### timeoutMs?

> `optional` **timeoutMs?**: `number`

##### type

> **type**: `"openai"` \| `"gateway"` \| `"direct"`

## Functions

### createLLMProvider()

> **createLLMProvider**(`config`): [`LLMProvider`](agent-loop.md#llmprovider-1)

#### Parameters

##### config

[`ProviderFactoryConfig`](#providerfactoryconfig)

#### Returns

[`LLMProvider`](agent-loop.md#llmprovider-1)
