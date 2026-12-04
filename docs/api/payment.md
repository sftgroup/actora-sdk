[**@actora/sdk**](index.md)

***

[@actora/sdk](index.md) / payment

# payment

## Classes

### A2AClient

a2a-pay client: paymentId two-phase (create → pay → settle).

#### Constructors

##### Constructor

> **new A2AClient**(`opts`): [`A2AClient`](#a2aclient)

###### Parameters

###### opts

`ClientOptions`

###### Returns

[`A2AClient`](#a2aclient)

#### Methods

##### create()

> **create**(`input`): `Promise`\<\{ `amountWei`: `string`; `payee`: `string`; `paymentId`: `string`; \}\>

Phase 1: create a payment intent.

###### Parameters

###### input

###### amountWei

`string`

###### chain?

`string`

###### metadata?

`Record`\<`string`, `unknown`\>

###### payee?

`string`

###### payer

`string`

###### Returns

`Promise`\<\{ `amountWei`: `string`; `payee`: `string`; `paymentId`: `string`; \}\>

##### settle()

> **settle**(`input`): `Promise`\<\{ `creditedWei`: `string`; `payer`: `string`; `paymentId`: `string`; `verified`: `boolean`; \}\>

Phase 2: verify the payer's on-chain payment tx (receipt only).

###### Parameters

###### input

###### chain?

`string`

###### paymentId

`string`

###### txHash

`string`

###### Returns

`Promise`\<\{ `creditedWei`: `string`; `payer`: `string`; `paymentId`: `string`; `verified`: `boolean`; \}\>

***

### SubscriptionPayments

#### Constructors

##### Constructor

> **new SubscriptionPayments**(`config`): [`SubscriptionPayments`](#subscriptionpayments)

###### Parameters

###### config

[`SubscriptionPaymentsConfig`](#subscriptionpaymentsconfig)

###### Returns

[`SubscriptionPayments`](#subscriptionpayments)

#### Methods

##### fetchX402Info()

> **fetchX402Info**(`agentId?`): `Promise`\<[`X402Info`](#x402info)\>

x402 protocol discovery (price / pay-to wallet / network).

###### Parameters

###### agentId?

`number`

传入时返回**该 agent 的收款地址**（`agents.payout_address`），
  让自动付款直接付给开发者；未配置该地址时网关回 409 PAYOUT_NOT_CONFIGURED。

###### Returns

`Promise`\<[`X402Info`](#x402info)\>

##### hasAccess()

> **hasAccess**(`agentId`, `subscriber`): `Promise`\<`boolean`\>

Unified access check across all rails (chain OR x402 / publisher fiat) via
the unified /api/v1/payments/access endpoint.

###### Parameters

###### agentId

`number`

###### subscriber

`` `0x${string}` ``

###### Returns

`Promise`\<`boolean`\>

##### pay()

> **pay**(`input`): `Promise`\<[`PaySubscriptionResult`](#paysubscriptionresult)\>

Pay for (or renew) a subscription using the chosen rail.

###### Parameters

###### input

[`PaySubscriptionInput`](#paysubscriptioninput)

###### Returns

`Promise`\<[`PaySubscriptionResult`](#paysubscriptionresult)\>

***

### TenantPlanPayments

#### Constructors

##### Constructor

> **new TenantPlanPayments**(`config`): [`TenantPlanPayments`](#tenantplanpayments)

###### Parameters

###### config

[`TenantPlanPaymentsConfig`](#tenantplanpaymentsconfig)

###### Returns

[`TenantPlanPayments`](#tenantplanpayments)

#### Methods

##### buy()

> **buy**(`input`): `Promise`\<[`BuyTenantPlanResult`](#buytenantplanresult)\>

Buy a platform subscription tier on the chosen rail.

###### Parameters

###### input

[`BuyTenantPlanInput`](#buytenantplaninput)

###### Returns

`Promise`\<[`BuyTenantPlanResult`](#buytenantplanresult)\>

## Interfaces

### BuyTenantPlanInput

#### Properties

##### cancelUrl?

> `optional` **cancelUrl?**: `string`

##### method

> **method**: [`TenantPlanPaymentMethod`](#tenantplanpaymentmethod)

##### subscriber

> **subscriber**: `` `0x${string}` ``

Buying wallet address.

##### successUrl?

> `optional` **successUrl?**: `string`

fiat: redirect targets after Stripe checkout.

##### tenantPlanId

> **tenantPlanId**: `string`

Platform plan id (plans table UUID).

##### txHash?

> `optional` **txHash?**: `string`

chain | x402: already-sent on-chain payment tx.

***

### PaySubscriptionInput

#### Properties

##### agentId

> **agentId**: `number`

##### approveTokenFirst?

> `optional` **approveTokenFirst?**: `boolean`

Chain rail: approve the ERC20 token before subscribing.

##### method

> **method**: [`SubscriptionPaymentMethod`](#subscriptionpaymentmethod)

##### period?

> `optional` **period?**: `SubscriptionPeriod`

Billing period (default 'month').

##### planId

> **planId**: `number`

##### priceWei?

> `optional` **priceWei?**: `bigint`

x402 rail: plan price in wei. When set, the automatic x402 payment uses
 this amount instead of reading the plan from the chain contract — needed
 for centralized agents whose plans live off-chain (central_plans).

##### subscriber?

> `optional` **subscriber?**: `` `0x${string}` ``

Buyer wallet. Required for x402; chain resolves from the wallet client.

##### txHash?

> `optional` **txHash?**: `string`

x402 rail: already-sent on-chain payment tx. When omitted and a wallet
 client is configured, the payment is sent automatically.

##### valueWei?

> `optional` **valueWei?**: `bigint`

Chain rail: native value override (defaults to the plan price).

***

### SubscriptionPaymentsConfig

#### Properties

##### accessToken?

> `optional` **accessToken?**: `string`

Optional gateway bearer token.

##### chain?

> `optional` **chain?**: `string`

Which chain to verify x402 payments on (default: bsc).

##### gatewayUrl?

> `optional` **gatewayUrl?**: `string`

Actora Gateway base URL (required for fiat / x402 rails).

##### subscriptionManager?

> `optional` **subscriptionManager?**: [`SubscriptionManager`](subscription.md#subscriptionmanager)

Chain rail — required for `method: 'chain'` and for automatic x402 payment.

##### walletClient?

> `optional` **walletClient?**: `object`

Wallet used to automatically fund an x402 payment (if txHash is not supplied).

***

### TenantPlanPaymentsConfig

#### Properties

##### accessToken?

> `optional` **accessToken?**: `string`

Optional gateway bearer token (B-end wallet JWT).

##### chain?

> `optional` **chain?**: `string`

Which chain to verify on-chain payments on (default: bsc).

##### gatewayUrl

> **gatewayUrl**: `string`

Actora Gateway base URL.

***

### X402Info

x402 protocol discovery returned by the unified endpoint.

#### Properties

##### chain

> **chain**: `string`

##### enabled

> **enabled**: `boolean`

##### network

> **network**: `string`

##### payTo

> **payTo**: `string`

##### priceWei

> **priceWei**: `string`

## Type Aliases

### BuyTenantPlanResult

> **BuyTenantPlanResult** = \{ `method`: `"chain"` \| `"x402"`; `planId`: `string`; `planSlug`: `string`; `quotaDaily`: `string`; `tenantId`: `string`; `txHash`: `string`; \} \| \{ `method`: `"fiat"`; `redirect`: `true`; `sessionId`: `string`; `sessionUrl`: `string`; \}

***

### PaySubscriptionResult

> **PaySubscriptionResult** = \{ `method`: `"chain"`; `subscriptionId`: `number`; `txHash`: `Hash`; \} \| \{ `creditedWei?`: `string`; `method`: `"x402"`; `subscriptionId`: `number`; `txHash`: `string`; \}

***

### SubscriptionPaymentMethod

> **SubscriptionPaymentMethod** = `"chain"` \| `"x402"`

***

### TenantPlanPaymentMethod

> **TenantPlanPaymentMethod** = `"chain"` \| `"fiat"` \| `"x402"`

## Variables

### PAYMENT\_VERSION

> `const` **PAYMENT\_VERSION**: `"0.3.1"` = `'0.3.1'`

对齐的通用支付引擎版本（`@keelcodes/payments`）。
