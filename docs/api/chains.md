[**@actora/sdk**](index.md)

***

[@actora/sdk](index.md) / chains

# chains

## Interfaces

### ChainDef

#### Properties

##### chainId

> **chainId**: `number`

##### explorerUrl

> **explorerUrl**: `string`

##### key

> **key**: [`ChainKey`](#chainkey)

##### label

> **label**: `string`

钱包 / 顶栏展示名（与 viem chain.name 对齐）

##### nativeSymbol

> **nativeSymbol**: `string`

##### shortLabel

> **shortLabel**: `string`

紧凑展示名（列表、badge）

##### testnet

> **testnet**: `boolean`

## Type Aliases

### ChainKey

> **ChainKey** = `"bsc"` \| `"ethereum"` \| `"base"` \| `"sepolia"`

## Variables

### ALL\_CHAIN\_KEYS

> `const` **ALL\_CHAIN\_KEYS**: readonly [`ChainKey`](#chainkey)[]

全部已知链（含测试网）；顺序即 UI 顺序的默认推导来源。

***

### CHAIN\_DEFS

> `const` **CHAIN\_DEFS**: `Record`\<[`ChainKey`](#chainkey), [`ChainDef`](#chaindef)\>

***

### CHAIN\_ID\_BY\_KEY

> `const` **CHAIN\_ID\_BY\_KEY**: `Record`\<[`ChainKey`](#chainkey), `number`\>

***

### DEFAULT\_CHAIN\_KEY

> `const` **DEFAULT\_CHAIN\_KEY**: [`ChainKey`](#chainkey) = `'bsc'`

业务链缺省值（仅用于展示；写操作必须由调用方显式指定链）。

***

### KEY\_BY\_CHAIN\_ID

> `const` **KEY\_BY\_CHAIN\_ID**: `Record`\<`number`, [`ChainKey`](#chainkey)\>

***

### PUBLIC\_CHAIN\_KEYS

> `const` **PUBLIC\_CHAIN\_KEYS**: readonly [`ChainKey`](#chainkey)[]

生产对外链（订阅 / 支付 / 市场），顺序即 UI 顺序。
