[**@actora/sdk**](index.md)

***

[@actora/sdk](index.md) / react

# react

## Interfaces

### UseAgentRunnerConfig

#### Properties

##### agentId

> **agentId**: `number`

##### chainConfig?

> `optional` **chainConfig?**: [`ChainConfig`](config.md#chainconfig)

##### encryptionKeyDerivation?

> `optional` **encryptionKeyDerivation?**: [`WalletKeyDerivationConfig`](#walletkeyderivationconfig)

Enable payload decryption with an injected browser wallet. Without this,
`useAgentRunner` can only work with wallets that export a private key.

##### ipfsGateways?

> `optional` **ipfsGateways?**: `string`[]

***

### UseAgentRunnerResult

#### Properties

##### ctx

> **ctx**: [`AgentRunContext`](agent.md#agentruncontext) \| `null`

##### error

> **error**: `Error` \| `null`

##### isLoading

> **isLoading**: `boolean`

##### refetch

> **refetch**: () => `void`

Re-trigger the load (e.g. after connecting wallet or subscribing)

###### Returns

`void`

***

### WalletKeyDerivationConfig

OPT-IN browser-wallet / passkey decryption. EIP-1193 wallets cannot export
the account private key, so the payload key is derived from a deterministic
secret instead — all three modes feed the *same* HKDF-SHA256 construction:

  v1 `personal-sign-hkdf` : `personal_sign` of a frozen text message
  v2 `eip712-hkdf`        : EIP-712 typed data (structured prompt)
  v3 `webauthn-prf-hkdf`  : WebAuthn PRF output — *not* a signature, bound by
                            the browser to the RP ID, so it cannot be replayed
                            by a phishing site on another origin

The derived key never leaves the browser and the account key is untouched.
Once agents are published with a set of values, that whole set is frozen:

  v1: `message` / `salt` / `infoPrefix`
  v2: `domain` / `types` / `primaryType` / `infoPrefix`
      (the typed-data message is derived from the address, never user input)
  v3: `prfSalt` / `salt` / `infoPrefix` / `rpId` / `credentialId`

Changing any of them makes existing payloads undecryptable. All three coexist.

v3 notes: `credentialId` is required — read it back from the on-chain
`payload_key_credential` attribute (`readPayloadKeyCredential`) or pass it
explicitly; there is no way to discover a credential from an address. A
connected wallet is still needed for the address bound into the HKDF info, so
decrypt with the same address you published with. When PRF is unavailable this
throws `PRF_UNSUPPORTED` and **never** falls back to a signature.

#### Extends

- [`WalletKeyDerivationParams`](core.md#walletkeyderivationparams)

#### Properties

##### credentialId?

> `optional` **credentialId?**: `string`

v3 only: base64url credential ID (from `createPrfCredential()` or the chain).

##### domain?

> `optional` **domain?**: `Record`\<`string`, `unknown`\>

v2 only: override the EIP-712 domain (defaults to `DEFAULT_EIP712_DOMAIN`).

##### infoPrefix?

> `optional` **infoPrefix?**: `string`

HKDF info prefix; `/<lowercased address>` is appended. Defaults to the
prefix of the selected `mode` (`agent-payload-encryption/v1`, `/v2` or `/v3`).

###### Inherited from

[`WalletKeyDerivationParams`](core.md#walletkeyderivationparams).[`infoPrefix`](core.md#infoprefix-2)

##### maxAttempts?

> `optional` **maxAttempts?**: `number`

Max HKDF attempts when the candidate scalar is out of range (default 8).

###### Inherited from

[`WalletKeyDerivationParams`](core.md#walletkeyderivationparams).[`maxAttempts`](core.md#maxattempts-1)

##### message?

> `optional` **message?**: `string`

Frozen message to sign (v1 only). Defaults to `DEFAULT_DERIVATION_MESSAGE`.

###### Inherited from

[`WalletKeyDerivationParams`](core.md#walletkeyderivationparams).[`message`](core.md#message-3)

##### mode

> **mode**: [`DerivationMode`](core.md#derivationmode)

`'personal-sign-hkdf'` (v1): signs a frozen text message — wallets render it
as a blind-sign prompt.
`'eip712-hkdf'` (v2): signs EIP-712 typed data — structured, domain-scoped.
`'webauthn-prf-hkdf'` (v3): no signature; passkey PRF output bound to the
site's domain.

###### Overrides

[`WalletKeyDerivationParams`](core.md#walletkeyderivationparams).[`mode`](core.md#mode-1)

##### prfSalt?

> `optional` **prfSalt?**: `string`

v3 only: PRF evaluation salt; defaults to the frozen `DEFAULT_PRF_SALT`.

##### primaryType?

> `optional` **primaryType?**: `string`

v2 only: override the EIP-712 primary type (defaults to `PayloadKey`).

##### rpId?

> `optional` **rpId?**: `string`

v3 only: WebAuthn RP ID; defaults to `location.hostname`.

##### salt?

> `optional` **salt?**: `string`

HKDF salt (domain separation). Defaults to `DEFAULT_DERIVATION_SALT`.

###### Inherited from

[`WalletKeyDerivationParams`](core.md#walletkeyderivationparams).[`salt`](core.md#salt-4)

##### types?

> `optional` **types?**: [`Eip712Types`](core.md#eip712types)

v2 only: override the EIP-712 types (defaults to `DEFAULT_EIP712_TYPES`).

## Functions

### useAgentRunner()

> **useAgentRunner**(`config`): [`UseAgentRunnerResult`](#useagentrunnerresult)

#### Parameters

##### config

[`UseAgentRunnerConfig`](#useagentrunnerconfig)

#### Returns

[`UseAgentRunnerResult`](#useagentrunnerresult)

## References

### AgentRunContext

Re-exports [AgentRunContext](agent.md#agentruncontext)

***

### OnChainReader

Re-exports [OnChainReader](agent.md#onchainreader)

***

### RunnableSkill

Re-exports [RunnableSkill](agent.md#runnableskill)

***

### WalletSigner

Re-exports [WalletSigner](agent.md#walletsigner)
