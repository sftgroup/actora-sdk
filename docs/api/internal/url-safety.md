[**@actora/sdk**](../index.md)

***

[@actora/sdk](../index.md) / internal/url-safety

# internal/url-safety

## Classes

### UrlSafetyError

#### Extends

- `Error`

#### Constructors

##### Constructor

> **new UrlSafetyError**(`code`, `message`): [`UrlSafetyError`](#urlsafetyerror)

###### Parameters

###### code

[`UrlSafetyCode`](#urlsafetycode)

###### message

`string`

###### Returns

[`UrlSafetyError`](#urlsafetyerror)

###### Overrides

`Error.constructor`

#### Properties

##### code

> `readonly` **code**: [`UrlSafetyCode`](#urlsafetycode)

## Interfaces

### UrlSafetyOptions

#### Properties

##### allowHttp?

> `optional` **allowHttp?**: `boolean`

允许 http://（默认 false；loopback / 私网放行时自动允许 http）

##### allowLoopback?

> `optional` **allowLoopback?**: `boolean`

允许回环地址（127.0.0.0/8、::1、localhost），默认 false

##### allowPrivateNetwork?

> `optional` **allowPrivateNetwork?**: `boolean`

允许私网 / link-local / CGNAT 等非公网段（默认 false；元数据地址仍拒绝）

## Type Aliases

### UrlSafetyCode

> **UrlSafetyCode** = `"empty"` \| `"too_long"` \| `"invalid_url"` \| `"protocol"` \| `"credentials"` \| `"loopback"` \| `"private_host"` \| `"metadata"` \| `"dns_failed"` \| `"redirect"`

## Functions

### assertSafeUrl()

> **assertSafeUrl**(`input`, `options?`): `URL`

校验收站 URL；不通过抛 `UrlSafetyError`（带 `code`）。

单次调用传入的 options 覆盖全局策略；未传的字段沿用全局策略。
通过返回规范化后的 URL。

#### Parameters

##### input

`unknown`

##### options?

[`UrlSafetyOptions`](#urlsafetyoptions) = `{}`

#### Returns

`URL`

***

### getUrlSafetyPolicy()

> **getUrlSafetyPolicy**(): `Required`\<[`UrlSafetyOptions`](#urlsafetyoptions)\>

读取当前全局策略（返回副本，避免外部篡改）。

#### Returns

`Required`\<[`UrlSafetyOptions`](#urlsafetyoptions)\>

***

### resetUrlSafetyPolicy()

> **resetUrlSafetyPolicy**(): `void`

恢复默认全拒绝策略（测试或临时放行后复位用）。

#### Returns

`void`

***

### setUrlSafetyPolicy()

> **setUrlSafetyPolicy**(`next?`): `void`

全局放行策略（进程内生效）。默认全拒绝；只应显式用于自托管 / 本地开发。

#### Parameters

##### next?

[`UrlSafetyOptions`](#urlsafetyoptions) = `{}`

#### Returns

`void`
