[**@actora/sdk**](index.md)

***

[@actora/sdk](index.md) / auth

# auth

## Interfaces

### ParsedSiweMessage

#### Extends

- [`SiweMessageParams`](#siwemessageparams)

#### Properties

##### address

> **address**: `string`

已完成 checksum/小写归一化的钱包地址

###### Inherited from

[`SiweMessageParams`](#siwemessageparams).[`address`](#address-1)

##### domain

> **domain**: `string`

站点主机（含端口），例如 `app.actora.ai` / `localhost:3000`

###### Inherited from

[`SiweMessageParams`](#siwemessageparams).[`domain`](#domain-1)

##### issuedAt

> **issuedAt**: `string`

ISO-8601，例如 `2026-11-14T08:30:00.000Z`

###### Inherited from

[`SiweMessageParams`](#siwemessageparams).[`issuedAt`](#issuedat-1)

##### nonce

> **nonce**: `string`

###### Inherited from

[`SiweMessageParams`](#siwemessageparams).[`nonce`](#nonce-1)

##### statement

> **statement**: `string`

##### uri

> **uri**: `string`

完整来源（协议 + 主机），例如 `https://app.actora.ai`

###### Inherited from

[`SiweMessageParams`](#siwemessageparams).[`uri`](#uri-1)

##### version

> **version**: `string`

***

### SiweMessageParams

#### Extended by

- [`ParsedSiweMessage`](#parsedsiwemessage)

#### Properties

##### address

> **address**: `string`

已完成 checksum/小写归一化的钱包地址

##### domain

> **domain**: `string`

站点主机（含端口），例如 `app.actora.ai` / `localhost:3000`

##### issuedAt

> **issuedAt**: `string`

ISO-8601，例如 `2026-11-14T08:30:00.000Z`

##### nonce

> **nonce**: `string`

##### uri

> **uri**: `string`

完整来源（协议 + 主机），例如 `https://app.actora.ai`

## Variables

### AUTH\_MESSAGE\_VERSION

> `const` **AUTH\_MESSAGE\_VERSION**: `2` = `2`

协议版本（客户端在请求头 X-Auth-Version 中携带）。

***

### AUTH\_VERSION\_HEADER

> `const` **AUTH\_VERSION\_HEADER**: `"X-Auth-Version"` = `'X-Auth-Version'`

承载协议版本的请求头名。

***

### LEGACY\_AUTH\_PREFIX

> `const` **LEGACY\_AUTH\_PREFIX**: `"actora:auth:"` = `'actora:auth:'`

旧格式前缀：`actora:auth:<timestamp>:<nonce>`。

***

### SIWE\_MAX\_CLOCK\_SKEW\_MS

> `const` **SIWE\_MAX\_CLOCK\_SKEW\_MS**: `number`

Issued At 允许的时钟偏移（毫秒）。

***

### SIWE\_STATEMENT

> `const` **SIWE\_STATEMENT**: `"Sign in to Actora. This request will not trigger a blockchain transaction or cost any gas."` = `'Sign in to Actora. This request will not trigger a blockchain transaction or cost any gas.'`

登录用途声明（EIP-4361 statement）。

***

### SIWE\_VERSION

> `const` **SIWE\_VERSION**: `"1"` = `'1'`

SIWE-lite 的 Version 字段（当前固定 1）。

## Functions

### buildLegacyAuthMessage()

> **buildLegacyAuthMessage**(`timestampSec`, `nonce`): `string`

构造旧格式挑战消息（兼容期）。

#### Parameters

##### timestampSec

`number`

##### nonce

`string`

#### Returns

`string`

***

### buildSiweMessage()

> **buildSiweMessage**(`params`): `string`

构造 SIWE-lite 登录消息（签名原文）。

#### Parameters

##### params

[`SiweMessageParams`](#siwemessageparams)

#### Returns

`string`

***

### isLegacyAuthMessage()

> **isLegacyAuthMessage**(`message`): `boolean`

是否为旧格式挑战消息。

#### Parameters

##### message

`string`

#### Returns

`boolean`

***

### parseSiweMessage()

> **parseSiweMessage**(`message`): [`ParsedSiweMessage`](#parsedsiwemessage) \| `null`

解析 SIWE-lite 消息；不是该格式（或字段缺失/非法）时返回 null。

#### Parameters

##### message

`string`

#### Returns

[`ParsedSiweMessage`](#parsedsiwemessage) \| `null`

***

### validateSiweMessage()

> **validateSiweMessage**(`message`, `opts?`): `string` \| `null`

校验 SIWE-lite 消息的域 / 来源 / 时效：
- `allowedDomains` 为空表示未配置（开发环境），跳过域白名单；
- URI 的主机必须与 domain 一致；
- Issued At 必须在 ±5 分钟内。
返回 null 表示通过，否则返回可直接回给客户端的错误文案。

#### Parameters

##### message

`string`

##### opts?

###### allowedDomains?

readonly `string`[]

###### maxSkewMs?

`number`

###### now?

`number`

#### Returns

`string` \| `null`
