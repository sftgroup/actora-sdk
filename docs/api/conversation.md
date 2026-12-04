[**@actora/sdk**](index.md)

***

[@actora/sdk](index.md) / conversation

# conversation

## Classes

### ConversationClient

#### Constructors

##### Constructor

> **new ConversationClient**(`config`): [`ConversationClient`](#conversationclient)

###### Parameters

###### config

[`ConversationClientConfig`](#conversationclientconfig)

###### Returns

[`ConversationClient`](#conversationclient)

#### Methods

##### cancelTask()

> **cancelTask**(`taskId`): `Promise`\<[`ConversationTask`](#conversationtask)\>

Cancel a task (queued → cancelled directly, running → aborted).

###### Parameters

###### taskId

`string`

###### Returns

`Promise`\<[`ConversationTask`](#conversationtask)\>

##### chat()

> **chat**(`params`): `Promise`\<[`ConversationChatResult`](#conversationchatresult)\>

Run a conversation and collect the full result.

###### Parameters

###### params

[`ConversationChatParams`](#conversationchatparams)

###### Returns

`Promise`\<[`ConversationChatResult`](#conversationchatresult)\>

##### createSession()

> **createSession**(`params`): `Promise`\<\{ `agentId?`: `number` \| `null`; `endUserId?`: `string` \| `null`; `id`: `string`; `tenant`: `string`; `title?`: `string` \| `null`; \}\>

Create a session (dialog container that owns many tasks). Idempotent.

###### Parameters

###### params

[`ConversationCreateSessionParams`](#conversationcreatesessionparams)

###### Returns

`Promise`\<\{ `agentId?`: `number` \| `null`; `endUserId?`: `string` \| `null`; `id`: `string`; `tenant`: `string`; `title?`: `string` \| `null`; \}\>

##### createTask()

> **createTask**(`params`): `Promise`\<[`ConversationTask`](#conversationtask)\>

Create a task — returns immediately with the task row (`status: queued`);
execution happens in the background. Throws `ConversationTaskError` with
`code === 'PARALLEL_TASKS_DISABLED'` (HTTP 403) when the tenant/plan is
configured to disallow multi-task / sub-agent.

###### Parameters

###### params

[`ConversationCreateTaskParams`](#conversationcreatetaskparams)

###### Returns

`Promise`\<[`ConversationTask`](#conversationtask)\>

##### getA2ATaskResult()

> **getA2ATaskResult**(`taskId`): `Promise`\<[`A2ADelegatedTaskResult`](#a2adelegatedtaskresult)\>

Fetch an A2A delegated-task result row (`a2a_task_results`).

###### Parameters

###### taskId

`string` \| `number`

###### Returns

`Promise`\<[`A2ADelegatedTaskResult`](#a2adelegatedtaskresult)\>

##### getCapabilities()

> **getCapabilities**(): `Promise`\<\{ `parallelTasks`: `boolean`; `parallelTasksOverride`: `boolean` \| `null`; \}\>

Query the integrator's capability flags (P9). When `parallelTasks` is false,
`createTask` will be rejected with HTTP 403 `PARALLEL_TASKS_DISABLED` —
callers should degrade to single-turn `chat()` in that case.

###### Returns

`Promise`\<\{ `parallelTasks`: `boolean`; `parallelTasksOverride`: `boolean` \| `null`; \}\>

##### getTask()

> **getTask**(`taskId`): `Promise`\<[`ConversationTask`](#conversationtask)\>

Fetch a single task by id.

###### Parameters

###### taskId

`string`

###### Returns

`Promise`\<[`ConversationTask`](#conversationtask)\>

##### listTasks()

> **listTasks**(`sessionId`): `Promise`\<[`ConversationTask`](#conversationtask)[]\>

List tasks of a session.

###### Parameters

###### sessionId

`string`

###### Returns

`Promise`\<[`ConversationTask`](#conversationtask)[]\>

##### stream()

> **stream**(`params`, `opts?`): `AsyncGenerator`\<[`ConversationSSEEvent`](#conversationsseevent)\>

Stream an agent conversation (SSE). Yields parsed events.

###### Parameters

###### params

[`ConversationChatParams`](#conversationchatparams)

###### opts?

###### signal?

`AbortSignal`

external AbortSignal — aborts the stream (e.g. user "stop")

###### Returns

`AsyncGenerator`\<[`ConversationSSEEvent`](#conversationsseevent)\>

***

### ConversationRequestError

Non-2xx response from `POST /api/v1/agent/runs`.
Keeps the structured 402 payment fields so callers can pay and resend
with the same `idempotencyKey`.

#### Extends

- `Error`

#### Constructors

##### Constructor

> **new ConversationRequestError**(`message`, `status`, `code?`, `approvalId?`, `refId?`, `payment?`): [`ConversationRequestError`](#conversationrequesterror)

###### Parameters

###### message

`string`

###### status

`number`

###### code?

`string`

###### approvalId?

`number`

###### refId?

`string`

###### payment?

`unknown`

###### Returns

[`ConversationRequestError`](#conversationrequesterror)

###### Overrides

`Error.constructor`

#### Properties

##### approvalId?

> `readonly` `optional` **approvalId?**: `number`

##### code?

> `readonly` `optional` **code?**: `string`

##### payment?

> `readonly` `optional` **payment?**: `unknown`

##### refId?

> `readonly` `optional` **refId?**: `string`

##### status

> `readonly` **status**: `number`

***

### ConversationTaskError

Thrown by task APIs when the platform rejects the request.
`code === 'PARALLEL_TASKS_DISABLED'` (HTTP 403) means the integrator/tenant
is configured to disallow multi-task / sub-agent (P9).

#### Extends

- `Error`

#### Constructors

##### Constructor

> **new ConversationTaskError**(`status`, `message`, `code?`): [`ConversationTaskError`](#conversationtaskerror)

###### Parameters

###### status

`number`

###### message

`string`

###### code?

`string`

###### Returns

[`ConversationTaskError`](#conversationtaskerror)

###### Overrides

`Error.constructor`

#### Properties

##### code?

> `readonly` `optional` **code?**: `string`

##### status

> `readonly` **status**: `number`

## Interfaces

### A2ADelegatedTaskResult

A2A delegated-task row as stored in `a2a_task_results` (GET /api/v1/a2a/task-result/:id).

#### Properties

##### agent\_id?

> `optional` **agent\_id?**: `number` \| `null`

##### created\_at?

> `optional` **created\_at?**: `string`

##### error\_message?

> `optional` **error\_message?**: `string` \| `null`

##### output\_data?

> `optional` **output\_data?**: `string` \| `null`

##### payment\_amount\_wei?

> `optional` **payment\_amount\_wei?**: `string` \| `null`

##### payment\_pay\_options?

> `optional` **payment\_pay\_options?**: \{ `prepay`: `boolean`; `sessionKey?`: `boolean`; \} \| `null`

历史字段（REQ-2）：`sessionKey` 自 2026-11-08 AA 下线起不再置位，保留以兼容旧行。

##### payment\_pay\_to?

> `optional` **payment\_pay\_to?**: `string` \| `null`

##### payment\_payer?

> `optional` **payment\_payer?**: `string` \| `null`

##### payment\_pending\_since?

> `optional` **payment\_pending\_since?**: `string` \| `null`

##### payment\_price\_usd\_cents?

> `optional` **payment\_price\_usd\_cents?**: `number` \| `null`

082：按次权威单价（美元美分），优先用于展示。

##### payment\_ref?

> `optional` **payment\_ref?**: `string` \| `null`

##### payment\_target\_agent\_id?

> `optional` **payment\_target\_agent\_id?**: `number` \| `null`

##### payment\_token?

> `optional` **payment\_token?**: `string` \| `null`

082：按次结算代币（USDC 合约地址）；NULL = 历史原生币任务。

##### status

> **status**: `number`

##### task\_id

> **task\_id**: `number`

##### updated\_at?

> `optional` **updated\_at?**: `string`

***

### ConversationChatParams

#### Properties

##### agentId?

> `optional` **agentId?**: `number`

Actora agent id (omit when using inline prompt/skills mode)

##### contextBudget?

> `optional` **contextBudget?**: `number`

##### enableMemory?

> `optional` **enableMemory?**: `boolean`

##### endUserId?

> `optional` **endUserId?**: `string`

Per-request end-user id. For B-end (partner) callers, a `0x<wallet>` value
triggers subscription proxying on the Gateway (access is authorized by that
wallet's ownership/subscription). Any other value is used for memory
isolation only. Overrides the constructor-level `endUserId`.

##### history?

> `optional` **history?**: `object`[]

Full conversation history — caller is responsible for per-end-user isolation

###### content

> **content**: `string`

###### role

> **role**: `"user"` \| `"assistant"`

##### idempotencyKey?

> `optional` **idempotencyKey?**: `string`

Stable idempotency key for this run (sent as `X-Idempotency-Key`).
Spend-policy approvals are keyed by it: approve in the UI, then resend the
SAME message with the SAME key so the approval is consumed instead of a
new one being created.

##### message

> **message**: `string`

##### prompt?

> `optional` **prompt?**: `string`

Inline mode: caller-supplied system prompt, bypasses Gateway agent lookup

##### skills?

> `optional` **skills?**: [`ConversationSkillDef`](#conversationskilldef)[]

Inline mode: caller-supplied tools (MCP/HTTP), injected into the run

##### tenantKeyId?

> `optional` **tenantKeyId?**: `string`

BYOK: id of a stored tenant-owned API key (resolved server-side by the Gateway)

***

### ConversationChatResult

#### Properties

##### clarification?

> `optional` **clarification?**: `string`

When set, the service asked the user to clarify instead of running the run

##### iterations?

> `optional` **iterations?**: `number`

##### text

> **text**: `string`

##### toolCalls

> **toolCalls**: `object`[]

###### arguments

> **arguments**: `Record`\<`string`, `unknown`\>

###### name

> **name**: `string`

###### result?

> `optional` **result?**: `unknown`

##### usage?

> `optional` **usage?**: `object`

###### completionTokens

> **completionTokens**: `number`

###### promptTokens

> **promptTokens**: `number`

###### totalTokens

> **totalTokens**: `number`

***

### ConversationClientConfig

#### Properties

##### accessToken?

> `optional` **accessToken?**: `string`

Gateway JWT access token from wallet-signed login (alternative to apiKey)

##### apiKey?

> `optional` **apiKey?**: `string`

Tenant API Key (actora_...) issued after registration (alternative to accessToken)

##### endUserId?

> `optional` **endUserId?**: `string`

End-user ID for memory isolation within the tenant (optional)

##### gatewayUrl

> **gatewayUrl**: `string`

Gateway base URL, e.g. https://actora.codes

##### llmApiKey?

> `optional` **llmApiKey?**: `string`

LLM API Key override — uses the caller's key instead of the tenant's (optional)

##### llmEndpoint?

> `optional` **llmEndpoint?**: `string`

LLM endpoint override for the caller's key, e.g. DeepSeek https://api.deepseek.com/v1 (optional)

##### llmModel?

> `optional` **llmModel?**: `string`

LLM model override for the caller's key, e.g. deepseek-chat (optional; default gpt-4o)

##### timeoutMs?

> `optional` **timeoutMs?**: `number`

Abort timeout in ms for a single stream (default 120s)

***

### ConversationCreateSessionParams

#### Properties

##### agentId?

> `optional` **agentId?**: `number`

##### endUserId?

> `optional` **endUserId?**: `string`

##### sessionId?

> `optional` **sessionId?**: `string`

##### title?

> `optional` **title?**: `string`

***

### ConversationCreateTaskParams

#### Properties

##### agentId?

> `optional` **agentId?**: `number`

Actora agent id (omit when using inline prompt/skills mode)

##### enableMemory?

> `optional` **enableMemory?**: `boolean`

##### endUserId?

> `optional` **endUserId?**: `string`

Per-request end-user id. For B-end (partner) callers, a `0x<wallet>` value
triggers subscription proxying on the Gateway (access is authorized by that
wallet's ownership/subscription). Any other value is used for memory
isolation only.

##### history?

> `optional` **history?**: `object`[]

Full conversation history (optional)

###### content

> **content**: `string`

###### role

> **role**: `"user"` \| `"assistant"`

##### message

> **message**: `string`

##### prompt?

> `optional` **prompt?**: `string`

Inline mode: caller-supplied system prompt

##### sessionId

> **sessionId**: `string`

##### skills?

> `optional` **skills?**: [`ConversationSkillDef`](#conversationskilldef)[]

Inline mode: caller-supplied tools

##### tenantKeyId?

> `optional` **tenantKeyId?**: `string`

BYOK: id of a stored tenant-owned API key

***

### ConversationSkillDef

#### Properties

##### description

> **description**: `string`

##### execution?

> `optional` **execution?**: `object`

###### endpoint?

> `optional` **endpoint?**: `string`

###### promptOverride?

> `optional` **promptOverride?**: `string`

###### skillFilter?

> `optional` **skillFilter?**: `string`[]

###### targetAgentId?

> `optional` **targetAgentId?**: `number`

###### toolName?

> `optional` **toolName?**: `string`

###### type

> **type**: `"mcp"` \| `"http"` \| `"a2a"`

##### inputSchema

> **inputSchema**: `Record`\<`string`, `unknown`\>

##### name

> **name**: `string`

***

### ConversationSSEEvent

#### Properties

##### approval?

> `optional` **approval?**: [`OnChainApprovalRequest`](#onchainapprovalrequest)

On-chain rail: the agent requested an A2A delegation the user must approve in their wallet

##### content?

> `optional` **content?**: `string`

##### error?

> `optional` **error?**: `string`

Attached to tool_result when tool execution failed

##### iterations?

> `optional` **iterations?**: `number`

##### llmSource?

> `optional` **llmSource?**: `"byok"` \| `"platform"`

Billing source of the LLM that produced this run (emitted on `done`).
 'byok' → caller's own key (not metered); 'platform' → Actora key (metered
 against the tenant's plan quota). Observability only — metering is server-side.

##### question?

> `optional` **question?**: `string`

Clarification question when the service decides the request needs disambiguation

##### toolArgs?

> `optional` **toolArgs?**: `Record`\<`string`, `unknown`\>

##### toolName?

> `optional` **toolName?**: `string`

##### toolResult?

> `optional` **toolResult?**: `unknown`

##### type

> **type**: `"text"` \| `"tool_call"` \| `"tool_result"` \| `"thinking"` \| `"done"` \| `"error"` \| `"clarification"` \| `"onchain_approval_required"`

##### usage?

> `optional` **usage?**: `object`

###### completionTokens

> **completionTokens**: `number`

###### promptTokens

> **promptTokens**: `number`

###### totalTokens

> **totalTokens**: `number`

***

### ConversationTask

#### Properties

##### agentId?

> `optional` **agentId?**: `number` \| `null`

##### createdAt

> **createdAt**: `string`

##### enableMemory

> **enableMemory**: `boolean`

##### endUserId?

> `optional` **endUserId?**: `string` \| `null`

##### error?

> `optional` **error?**: `string` \| `null`

##### finishedAt?

> `optional` **finishedAt?**: `string` \| `null`

##### history?

> `optional` **history?**: `unknown`

##### id

> **id**: `string`

##### iterations?

> `optional` **iterations?**: `number` \| `null`

##### message

> **message**: `string`

##### prompt?

> `optional` **prompt?**: `string` \| `null`

##### result?

> `optional` **result?**: `string` \| `null`

##### sessionId

> **sessionId**: `string`

##### skills?

> `optional` **skills?**: `unknown`

##### startedAt?

> `optional` **startedAt?**: `string` \| `null`

##### status

> **status**: [`ConversationTaskStatus`](#conversationtaskstatus-1)

##### tenant

> **tenant**: `string`

##### usage?

> `optional` **usage?**: `unknown`

***

### OnChainApprovalRequest

On-chain rail (2026-08-08): the user's own wallet must create the A2A task —
they pay the gas and become the on-chain client. Emitted by the Conversation
Service when a run requests an auditable / settled delegation.

#### Properties

##### inputData

> **inputData**: `string`

##### targetAgentId

> **targetAgentId**: `number`

##### taskType

> **taskType**: `string`

## Type Aliases

### ConversationTaskStatus

> **ConversationTaskStatus** = `"queued"` \| `"running"` \| `"done"` \| `"error"` \| `"cancelled"`

## Variables

### A2A\_STATUS

> `const` **A2A\_STATUS**: `object`

`a2a_task_results.status` values (Gateway worker).

#### Type Declaration

##### AWAITING\_PAYMENT

> `readonly` **AWAITING\_PAYMENT**: `4` = `4`

##### DONE

> `readonly` **DONE**: `2` = `2`

##### ERROR

> `readonly` **ERROR**: `3` = `3`

##### PROCESSING

> `readonly` **PROCESSING**: `1` = `1`
