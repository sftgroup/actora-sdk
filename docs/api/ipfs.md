[**@actora/sdk**](index.md)

***

[@actora/sdk](index.md) / ipfs

# ipfs

## Classes

### IPFSUploader

#### Constructors

##### Constructor

> **new IPFSUploader**(`config?`): [`IPFSUploader`](#ipfsuploader)

###### Parameters

###### config?

[`IPFSUploaderConfig`](#ipfsuploaderconfig) = `{}`

###### Returns

[`IPFSUploader`](#ipfsuploader)

#### Methods

##### getUrl()

> **getUrl**(`cid`): `string`

Build a public access URL from a CID.

###### Parameters

###### cid

`string`

###### Returns

`string`

##### isConfigured()

> **isConfigured**(): `boolean`

###### Returns

`boolean`

##### uploadEncryptedPayload()

> **uploadEncryptedPayload**(`payload`, `agentName?`): `Promise`\<[`IPFSUploadResult`](#ipfsuploadresult)\>

Upload an encrypted agent payload to IPFS.
This is the primary method used by Agent Studio publish flow.

###### Parameters

###### payload

[`EncryptedPayload`](core.md#encryptedpayload)

###### agentName?

`string`

###### Returns

`Promise`\<[`IPFSUploadResult`](#ipfsuploadresult)\>

##### uploadFile()

> **uploadFile**(`content`, `fileName?`, `mimeType?`): `Promise`\<[`IPFSUploadResult`](#ipfsuploadresult)\>

Upload a file / Blob / Buffer / Uint8Array / string to IPFS.

###### Parameters

###### content

`string` \| `Uint8Array`\<`ArrayBufferLike`\> \| `Blob` \| `Buffer`\<`ArrayBufferLike`\>

###### fileName?

`string`

###### mimeType?

`string`

###### Returns

`Promise`\<[`IPFSUploadResult`](#ipfsuploadresult)\>

##### uploadJSON()

> **uploadJSON**(`data`, `metadata?`): `Promise`\<[`IPFSUploadResult`](#ipfsuploadresult)\>

Upload JSON-serializable data to IPFS.

###### Parameters

###### data

`unknown`

Any JSON-serializable value

###### metadata?

Optional name / keyvalues for Pinata metadata

###### keyvalues?

`Record`\<`string`, `string`\>

###### name?

`string`

###### Returns

`Promise`\<[`IPFSUploadResult`](#ipfsuploadresult)\>

##### uploadString()

> **uploadString**(`content`, `name?`): `Promise`\<[`IPFSUploadResult`](#ipfsuploadresult)\>

###### Parameters

###### content

`string`

###### name?

`string`

###### Returns

`Promise`\<[`IPFSUploadResult`](#ipfsuploadresult)\>

## Interfaces

### IPFSUploaderConfig

#### Properties

##### customApiKey?

> `optional` **customApiKey?**: `string`

Custom API key for non-Pinata endpoints

##### customEndpoint?

> `optional` **customEndpoint?**: `string`

Custom IPFS API endpoint. Falls back to Pinata if not set.

##### gatewayUrl?

> `optional` **gatewayUrl?**: `string`

Gateway URL for building access URLs (default: ipfs.io)

##### namePrefix?

> `optional` **namePrefix?**: `string`

Metadata name prefix for pinned files

##### pinataGroupId?

> `optional` **pinataGroupId?**: `string`

Pinata group ID for organizing pinned files

##### pinataJwt?

> `optional` **pinataJwt?**: `string`

Pinata JWT token. Required for Pinata uploads.

##### timeoutMs?

> `optional` **timeoutMs?**: `number`

Request timeout in ms (default: 30_000)

***

### IPFSUploadResult

#### Properties

##### cid

> **cid**: `string`

IPFS CID (Content Identifier)

##### raw

> **raw**: `Record`\<`string`, `unknown`\>

Raw response from the upload endpoint

##### url

> **url**: `string`

Full IPFS gateway URL

## Variables

### defaultIPFSUploader

> `const` **defaultIPFSUploader**: [`IPFSUploader`](#ipfsuploader)

Shared default instance (unconfigured until pinataJwt is set).
