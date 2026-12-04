[**@actora/sdk**](index.md)

***

[@actora/sdk](index.md) / agent-loop

# agent-loop

## Classes

### A2ADaemon

#### Extends

- `EventEmitter`

#### Constructors

##### Constructor

> **new A2ADaemon**(`config`): [`A2ADaemon`](#a2adaemon)

###### Parameters

###### config

[`A2ADaemonConfig`](#a2adaemonconfig)

###### Returns

[`A2ADaemon`](#a2adaemon)

###### Overrides

`EventEmitter.constructor`

#### Accessors

##### status

###### Get Signature

> **get** **status**(): `object`

###### Returns

`object`

###### agentId

> **agentId**: `number`

###### processedCount

> **processedCount**: `number`

###### running

> **running**: `boolean`

#### Methods

##### start()

> **start**(): `void`

###### Returns

`void`

##### stop()

> **stop**(): `void`

###### Returns

`void`

***

### AgentLoop

#### Constructors

##### Constructor

> **new AgentLoop**(`config`): [`AgentLoop`](#agentloop)

###### Parameters

###### config

[`AgentLoopConfig`](#agentloopconfig)

###### Returns

[`AgentLoop`](#agentloop)

#### Methods

##### abort()

> **abort**(): `void`

###### Returns

`void`

##### run()

> **run**(`userMessage`, `history?`): `Promise`\<[`AgentLoopResult`](#agentloopresult)\>

###### Parameters

###### userMessage

`string`

###### history?

`object`[] = `[]`

###### Returns

`Promise`\<[`AgentLoopResult`](#agentloopresult)\>

***

### ContextCompactor

#### Constructors

##### Constructor

> **new ContextCompactor**(`llmProvider`, `compactModel?`): [`ContextCompactor`](#contextcompactor)

###### Parameters

###### llmProvider

[`LLMProvider`](#llmprovider-1)

###### compactModel?

`string` = `'gpt-4o-mini'`

###### Returns

[`ContextCompactor`](#contextcompactor)

#### Methods

##### compact()

> **compact**(`messages`): `Promise`\<[`LLMMessage`](#llmmessage)[]\>

Compact messages: keep system prompt + last 2 turns, summarize the rest.
Returns original array if not enough messages or compaction fails.

###### Parameters

###### messages

[`LLMMessage`](#llmmessage)[]

###### Returns

`Promise`\<[`LLMMessage`](#llmmessage)[]\>

##### estimateTokens()

> **estimateTokens**(`messages`): `number`

Rough token estimation: 1 token ≈ 4 characters

###### Parameters

###### messages

[`LLMMessage`](#llmmessage)[]

###### Returns

`number`

***

### FactExtractor

#### Constructors

##### Constructor

> **new FactExtractor**(`llmProvider`, `factModel?`): [`FactExtractor`](#factextractor)

###### Parameters

###### llmProvider

[`LLMProvider`](#llmprovider-1)

###### factModel?

`string` = `'gpt-4o-mini'`

###### Returns

[`FactExtractor`](#factextractor)

#### Methods

##### extract()

> **extract**(`userMessage`, `assistantResponse`): `Promise`\<`string`[]\>

Extract simple facts from the conversation for memory storage

###### Parameters

###### userMessage

`string`

###### assistantResponse

`string`

###### Returns

`Promise`\<`string`[]\>

***

### LoopTraceEmitter

#### Constructors

##### Constructor

> **new LoopTraceEmitter**(`config?`): [`LoopTraceEmitter`](#looptraceemitter)

###### Parameters

###### config?

[`TraceConfig`](traces.md#traceconfig)

###### Returns

[`LoopTraceEmitter`](#looptraceemitter)

#### Methods

##### emit()

> **emit**(`event`): `void`

###### Parameters

###### event

`Omit`\<[`TraceEvent`](traces.md#traceevent), `"timestamp"`\>

###### Returns

`void`

***

### ToolExecutor

#### Constructors

##### Constructor

> **new ToolExecutor**(`opts`): [`ToolExecutor`](#toolexecutor)

###### Parameters

###### opts

`ExecuteOptions`

###### Returns

[`ToolExecutor`](#toolexecutor)

#### Methods

##### executeBatch()

> **executeBatch**(`calls`): `Promise`\<[`ToolCallRecord`](#toolcallrecord)[]\>

###### Parameters

###### calls

`object`[]

###### Returns

`Promise`\<[`ToolCallRecord`](#toolcallrecord)[]\>

##### executeSingle()

> **executeSingle**(`name`, `args`): `Promise`\<[`ToolCallRecord`](#toolcallrecord)\>

###### Parameters

###### name

`string`

###### args

`Record`\<`string`, `unknown`\>

###### Returns

`Promise`\<[`ToolCallRecord`](#toolcallrecord)\>

##### getToolNames()

> **getToolNames**(): `string`[]

###### Returns

`string`[]

##### hasTool()

> **hasTool**(`name`): `boolean`

###### Parameters

###### name

`string`

###### Returns

`boolean`

## Interfaces

### A2ADaemonConfig

#### Properties

##### a2a

> **a2a**: [`A2AProtocol`](a2a.md#a2aprotocol)

Initialized A2AProtocol instance

##### agentId

> **agentId**: `number`

Your agent's numeric ID

##### autoComplete?

> `optional` **autoComplete?**: `boolean`

If true, daemon will auto-complete tasks (call completeTask on-chain)

##### gatewayUrl?

> `optional` **gatewayUrl?**: `string`

Gateway URL for fetching pre-computed LLM results

##### maxPerPoll?

> `optional` **maxPerPoll?**: `number`

Max tasks to process per poll (default: 3)

##### pollIntervalMs?

> `optional` **pollIntervalMs?**: `number`

Poll interval in milliseconds (default: 15000)

***

### A2ATaskResult

#### Properties

##### completed

> **completed**: `boolean`

If task was auto-completed on-chain

##### error?

> `optional` **error?**: `string`

Error message if failed

##### gatewayOutput?

> `optional` **gatewayOutput?**: `string`

LLM-generated output from Gateway (if available)

##### task

> **task**: [`A2ATask`](core.md#a2atask)

##### txHash?

> `optional` **txHash?**: `string`

Transaction hash if completed

***

### AgentLoopConfig

#### Properties

##### compactModel?

> `optional` **compactModel?**: `string`

LLM model for context compaction summaries (default: gpt-4o-mini)

##### contextBudget?

> `optional` **contextBudget?**: `number`

Maximum total tokens for messages array — triggers compaction when exceeded

##### ctx

> **ctx**: [`LoopRunContext`](#loopruncontext)

##### factExtractionModel?

> `optional` **factExtractionModel?**: `string`

LLM model for fact extraction (default: gpt-4o-mini)

##### llmProvider

> **llmProvider**: [`LLMProvider`](#llmprovider-1)

##### maxIterations?

> `optional` **maxIterations?**: `number`

##### memory?

> `optional` **memory?**: [`MemoryConfig`](memory.md#memoryconfig)

Memory configuration — enables cross-session memory (default: disabled)

##### onComplete?

> `optional` **onComplete?**: (`result`) => `void`

###### Parameters

###### result

[`AgentLoopResult`](#agentloopresult)

###### Returns

`void`

##### onError?

> `optional` **onError?**: (`error`) => `void`

###### Parameters

###### error

`Error`

###### Returns

`void`

##### onTextDelta?

> `optional` **onTextDelta?**: (`delta`) => `void`

###### Parameters

###### delta

`string`

###### Returns

`void`

##### onThinking?

> `optional` **onThinking?**: (`message`) => `void`

###### Parameters

###### message

`string`

###### Returns

`void`

##### onToolCall?

> `optional` **onToolCall?**: (`call`) => `void`

###### Parameters

###### call

[`ToolCallStart`](#toolcallstart)

###### Returns

`void`

##### onToolResult?

> `optional` **onToolResult?**: (`result`) => `void`

###### Parameters

###### result

[`ToolCallResult`](#toolcallresult)

###### Returns

`void`

##### timeoutMs?

> `optional` **timeoutMs?**: `number`

##### trace?

> `optional` **trace?**: [`TraceConfig`](traces.md#traceconfig)

Trace configuration — enables structured observability (default: disabled)

***

### AgentLoopResult

#### Properties

##### finalText

> **finalText**: `string`

##### toolCalls

> **toolCalls**: [`ToolCallRecord`](#toolcallrecord)[]

##### totalDuration

> **totalDuration**: `number`

##### totalIterations

> **totalIterations**: `number`

##### usage

> **usage**: `object`

###### completionTokens

> **completionTokens**: `number`

###### promptTokens

> **promptTokens**: `number`

###### totalTokens

> **totalTokens**: `number`

***

### ChatRequest

#### Properties

##### maxTokens?

> `optional` **maxTokens?**: `number`

##### messages

> **messages**: [`LLMMessage`](#llmmessage)[]

##### model

> **model**: `string`

##### temperature?

> `optional` **temperature?**: `number`

##### tools?

> `optional` **tools?**: [`OpenAIToolDef`](#openaitooldef)[]

***

### LLMMessage

#### Properties

##### content

> **content**: `string` \| `null`

##### name?

> `optional` **name?**: `string`

##### role

> **role**: `"user"` \| `"assistant"` \| `"system"` \| `"tool"`

##### tool\_call\_id?

> `optional` **tool\_call\_id?**: `string`

##### tool\_calls?

> `optional` **tool\_calls?**: [`LLMToolCall`](#llmtoolcall)[]

***

### LLMProvider

#### Properties

##### model?

> `optional` **model?**: `string`

Default model the provider is configured with — used when the loop has no explicit model

#### Methods

##### chatStream()

> **chatStream**(`request`, `signal?`): `AsyncGenerator`\<[`ChatStreamEvent`](#chatstreamevent)\>

###### Parameters

###### request

[`ChatRequest`](#chatrequest)

###### signal?

`AbortSignal`

###### Returns

`AsyncGenerator`\<[`ChatStreamEvent`](#chatstreamevent)\>

***

### LLMToolCall

#### Properties

##### function

> **function**: `object`

###### arguments

> **arguments**: `string`

###### name

> **name**: `string`

##### id

> **id**: `string`

##### type

> **type**: `"function"`

***

### LoopRunContext

#### Properties

##### agentId

> **agentId**: `number`

##### maxTokens?

> `optional` **maxTokens?**: `number`

##### model?

> `optional` **model?**: `string`

##### prompt

> **prompt**: `string`

##### skills

> **skills**: [`RunnableSkill`](agent.md#runnableskill)[]

##### subscriberAddress?

> `optional` **subscriberAddress?**: `string`

Wallet address of the current subscriber — used by Memory recall/store

##### temperature?

> `optional` **temperature?**: `number`

***

### OpenAIToolDef

#### Properties

##### function

> **function**: `object`

###### description

> **description**: `string`

###### name

> **name**: `string`

###### parameters

> **parameters**: `Record`\<`string`, `unknown`\>

##### type

> **type**: `"function"`

***

### PlatformToolContext

#### Properties

##### a2a

> **a2a**: [`A2AProtocol`](a2a.md#a2aprotocol)

##### agentRegistry

> **agentRegistry**: [`AgentRegistry`](registry.md#agentregistry)

##### agentRunner

> **agentRunner**: [`AgentRunner`](agent.md#agentrunner)

##### configurationRegistry?

> `optional` **configurationRegistry?**: `object`

###### getAgentConfigs()

> **getAgentConfigs**(`agentId`): `Promise`\<`unknown`[]\>

###### Parameters

###### agentId

`number`

###### Returns

`Promise`\<`unknown`[]\>

###### getConfig()

> **getConfig**(`agentId`, `key`): `Promise`\<\{ `dataType`: `string`; `value`: `string`; \}\>

###### Parameters

###### agentId

`number`

###### key

`string`

###### Returns

`Promise`\<\{ `dataType`: `string`; `value`: `string`; \}\>

###### setConfig()

> **setConfig**(`agentId`, `key`, `value`, `dataType`): `Promise`\<`unknown`\>

###### Parameters

###### agentId

`number`

###### key

`string`

###### value

`string`

###### dataType

`string`

###### Returns

`Promise`\<`unknown`\>

##### gatewayToken?

> `optional` **gatewayToken?**: `string`

##### gatewayUrl?

> `optional` **gatewayUrl?**: `string`

##### ipfsUploader?

> `optional` **ipfsUploader?**: [`IPFSUploader`](ipfs.md#ipfsuploader)

##### multiEndpointRegistry?

> `optional` **multiEndpointRegistry?**: `object`

###### getActiveAgentEndpoints()

> **getActiveAgentEndpoints**(`agentId`): `Promise`\<`unknown`[]\>

###### Parameters

###### agentId

`number`

###### Returns

`Promise`\<`unknown`[]\>

###### getAgentEndpoints()

> **getAgentEndpoints**(`agentId`): `Promise`\<`unknown`[]\>

###### Parameters

###### agentId

`number`

###### Returns

`Promise`\<`unknown`[]\>

###### getBestMCPUrl()

> **getBestMCPUrl**(`agentId`): `Promise`\<`string`\>

###### Parameters

###### agentId

`number`

###### Returns

`Promise`\<`string`\>

##### reputationRegistry?

> `optional` **reputationRegistry?**: [`ReputationRegistry`](reputation.md#reputationregistry)

##### subscriptionManager

> **subscriptionManager**: [`SubscriptionManager`](subscription.md#subscriptionmanager)

##### userAddress

> **userAddress**: `string`

***

### PlatformToolDef

#### Properties

##### function

> **function**: `object`

###### description

> **description**: `string`

###### name

> **name**: `string`

###### parameters

> **parameters**: `Record`\<`string`, `unknown`\>

##### type

> **type**: `"function"`

***

### ToolCallRecord

#### Properties

##### arguments

> **arguments**: `Record`\<`string`, `unknown`\>

##### callId

> **callId**: `string`

##### durationMs

> **durationMs**: `number`

##### error?

> `optional` **error?**: `string`

##### name

> **name**: `string`

##### result

> **result**: `unknown`

***

### ToolCallResult

#### Properties

##### callId

> **callId**: `string`

##### durationMs

> **durationMs**: `number`

##### error?

> `optional` **error?**: `string`

##### name

> **name**: `string`

##### result

> **result**: `unknown`

***

### ToolCallStart

#### Properties

##### arguments

> **arguments**: `Record`\<`string`, `unknown`\>

##### callId

> **callId**: `string`

##### name

> **name**: `string`

## Type Aliases

### ChatStreamEvent

> **ChatStreamEvent** = \{ `content`: `string`; `type`: `"text_delta"`; \} \| \{ `callId`: `string`; `name`: `string`; `type`: `"tool_call_start"`; \} \| \{ `arguments`: `string`; `callId`: `string`; `type`: `"tool_call_delta"`; \} \| \{ `type`: `"done"`; `usage`: \{ `completionTokens`: `number`; `promptTokens`: `number`; `totalTokens`: `number`; \}; \} \| \{ `error`: `Error`; `type`: `"error"`; \}

## Functions

### buildPlatformTools()

> **buildPlatformTools**(`available?`): [`PlatformToolDef`](#platformtooldef)[]

#### Parameters

##### available?

(`"a2a"` \| `"subscription"` \| `"reputation"` \| `"identity"` \| `"configuration"` \| `"endpoint"` \| `"gateway"` \| `"ipfs"`)[]

#### Returns

[`PlatformToolDef`](#platformtooldef)[]

***

### buildSystemPrompt()

> **buildSystemPrompt**(`prompt`, `skills`): `string`

#### Parameters

##### prompt

`string`

##### skills

[`RunnableSkill`](agent.md#runnableskill)[]

#### Returns

`string`

***

### buildTools()

> **buildTools**(`skills`): [`OpenAIToolDef`](#openaitooldef)[]

#### Parameters

##### skills

[`RunnableSkill`](agent.md#runnableskill)[]

#### Returns

[`OpenAIToolDef`](#openaitooldef)[]

***

### executePlatformTool()

> **executePlatformTool**(`toolName`, `args`, `ctx`): `Promise`\<`unknown`\>

#### Parameters

##### toolName

`string`

##### args

`Record`\<`string`, `unknown`\>

##### ctx

[`PlatformToolContext`](#platformtoolcontext)

#### Returns

`Promise`\<`unknown`\>

***

### getAllPlatformToolNames()

> **getAllPlatformToolNames**(): `string`[]

#### Returns

`string`[]

***

### wrapPlatformToolsAsSkills()

> **wrapPlatformToolsAsSkills**(`ctx`, `modules?`): [`RunnableSkill`](agent.md#runnableskill)[]

Merge platform tools into an AgentLoop's skill list.
When AgentLoop calls execute(toolName, args), the platform executor handles it.

#### Parameters

##### ctx

[`PlatformToolContext`](#platformtoolcontext)

##### modules?

(`"a2a"` \| `"subscription"` \| `"reputation"` \| `"identity"` \| `"configuration"` \| `"endpoint"` \| `"gateway"` \| `"ipfs"`)[]

#### Returns

[`RunnableSkill`](agent.md#runnableskill)[]
