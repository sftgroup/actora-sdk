[**@actora/sdk**](index.md)

***

[@actora/sdk](index.md) / traces

# traces

## Classes

### HttpTraceEmitter

Batched HTTP trace emitter — sends events to a remote collector

#### Implements

- [`TraceEmitter`](#traceemitter)

#### Constructors

##### Constructor

> **new HttpTraceEmitter**(`endpoint`, `authToken?`, `flushIntervalMs?`, `maxBufferSize?`): [`HttpTraceEmitter`](#httptraceemitter)

###### Parameters

###### endpoint

`string`

###### authToken?

`string`

###### flushIntervalMs?

`number` = `5000`

###### maxBufferSize?

`number` = `100`

###### Returns

[`HttpTraceEmitter`](#httptraceemitter)

#### Methods

##### emit()

> **emit**(`event`): `void`

###### Parameters

###### event

[`TraceEvent`](#traceevent)

###### Returns

`void`

###### Implementation of

[`TraceEmitter`](#traceemitter).[`emit`](#emit-2)

***

### NoopTraceEmitter

No-op emitter — zero overhead when tracing is not configured

#### Implements

- [`TraceEmitter`](#traceemitter)

#### Constructors

##### Constructor

> **new NoopTraceEmitter**(): [`NoopTraceEmitter`](#nooptraceemitter)

###### Returns

[`NoopTraceEmitter`](#nooptraceemitter)

#### Methods

##### emit()

> **emit**(`_event`): `void`

###### Parameters

###### \_event

[`TraceEvent`](#traceevent)

###### Returns

`void`

###### Implementation of

[`TraceEmitter`](#traceemitter).[`emit`](#emit-2)

## Interfaces

### TraceConfig

#### Properties

##### emitter

> **emitter**: [`TraceEmitter`](#traceemitter)

##### enabled

> **enabled**: `boolean`

***

### TraceEmitter

#### Methods

##### emit()

> **emit**(`event`): `void`

###### Parameters

###### event

[`TraceEvent`](#traceevent)

###### Returns

`void`

***

### TraceEvent

#### Properties

##### agentId

> **agentId**: `number`

##### data

> **data**: `Record`\<`string`, `unknown`\>

##### sessionId

> **sessionId**: `string`

##### tenantId

> **tenantId**: `string`

##### timestamp

> **timestamp**: `number`

##### type

> **type**: `"tool_call"` \| `"tool_result"` \| `"text_delta"` \| `"session_complete"`
