[**@actora/sdk**](index.md)

***

[@actora/sdk](index.md) / proofs

# proofs

## Interfaces

### ExecutionProofBundle

证明包（与网关 services/execution-proof.ts 的 ExecutionProofBundle 对齐）。

#### Properties

##### manifest

> **manifest**: `Record`\<`string`, `unknown`\>

##### manifestHash

> **manifestHash**: `string`

##### requestHash

> **requestHash**: `string`

##### signature

> **signature**: `string`

##### signer

> **signer**: `string`

##### tag

> **tag**: `"signed-manifest-v1"`

***

### ExecutionProofVerifyResult

#### Properties

##### manifestHash

> **manifestHash**: `string` \| `null`

##### reason?

> `optional` **reason?**: [`ExecutionProofVerifyReason`](#executionproofverifyreason)

##### signer

> **signer**: `string` \| `null`

##### valid

> **valid**: `boolean`

## Type Aliases

### ExecutionProofVerifyReason

> **ExecutionProofVerifyReason** = `"bad-tag"` \| `"bad-manifest"` \| `"request-hash-mismatch"` \| `"manifest-hash-mismatch"` \| `"expired"` \| `"bad-signature"` \| `"signer-mismatch"`

## Functions

### verifyExecutionProof()

> **verifyExecutionProof**(`baseUrl`, `proof`, `accessToken?`): `Promise`\<[`ExecutionProofVerifyResult`](#executionproofverifyresult)\>

校验执行证明（POST /api/v1/proofs/verify）。

#### Parameters

##### baseUrl

`string`

##### proof

[`ExecutionProofBundle`](#executionproofbundle)

##### accessToken?

`string`

#### Returns

`Promise`\<[`ExecutionProofVerifyResult`](#executionproofverifyresult)\>
