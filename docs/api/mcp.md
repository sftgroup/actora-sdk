[**@actora/sdk**](index.md)

***

[@actora/sdk](index.md) / mcp

# mcp

## Classes

### MCPConnector

#### Constructors

##### Constructor

> **new MCPConnector**(`config`): [`MCPConnector`](#mcpconnector)

###### Parameters

###### config

[`MCPConnectorConfig`](#mcpconnectorconfig)

###### Returns

[`MCPConnector`](#mcpconnector)

#### Methods

##### callTool()

> **callTool**(`name`, `args?`): `Promise`\<[`MCPCallResult`](#mcpcallresult)\>

Call a tool on the MCP server.

###### Parameters

###### name

`string`

###### args?

`Record`\<`string`, `unknown`\> = `{}`

###### Returns

`Promise`\<[`MCPCallResult`](#mcpcallresult)\>

##### listResources()

> **listResources**(): `Promise`\<`unknown`[]\>

###### Returns

`Promise`\<`unknown`[]\>

##### listTools()

> **listTools**(): `Promise`\<[`MCPTool`](#mcptool)[]\>

List available tools from the MCP server.

###### Returns

`Promise`\<[`MCPTool`](#mcptool)[]\>

##### readResource()

> **readResource**(`uri`): `Promise`\<`unknown`\>

###### Parameters

###### uri

`string`

###### Returns

`Promise`\<`unknown`\>

##### fromAgent()

> `static` **fromAgent**(`mcp`, `opts?`): [`MCPConnector`](#mcpconnector)

Create from an Agent's McpConnection.

###### Parameters

###### mcp

[`McpConnection`](core.md#mcpconnection)

###### opts?

`Partial`\<[`MCPConnectorConfig`](#mcpconnectorconfig)\>

###### Returns

[`MCPConnector`](#mcpconnector)

## Interfaces

### MCPCallResult

#### Properties

##### content

> **content**: `object`[]

###### data?

> `optional` **data?**: `string`

###### text?

> `optional` **text?**: `string`

###### type

> **type**: `string`

##### isError?

> `optional` **isError?**: `boolean`

***

### MCPConnectorConfig

#### Properties

##### authHeader?

> `optional` **authHeader?**: `string`

Auth header value (e.g. "Bearer xxx")

##### signature?

> `optional` **signature?**: `string`

Optional: wallet signature for authentication

##### subscriberAddress?

> `optional` **subscriberAddress?**: `string`

Optional: subscriber address for subscription-gated MCP servers

##### timeoutMs?

> `optional` **timeoutMs?**: `number`

Request timeout in ms (default: 30_000)

##### timestamp?

> `optional` **timestamp?**: `number`

##### transport?

> `optional` **transport?**: `"http"` \| `"sse"`

Transport type

##### url

> **url**: `string`

MCP server base URL

***

### MCPTool

#### Properties

##### description?

> `optional` **description?**: `string`

##### inputSchema

> **inputSchema**: `Record`\<`string`, `unknown`\>

##### name

> **name**: `string`

## Variables

### MCP\_VERSION

> `const` **MCP\_VERSION**: `"0.1.0"` = `'0.1.0'`
