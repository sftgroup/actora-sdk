[**@actora/sdk**](index.md)

***

[@actora/sdk](index.md) / subscription

# subscription

## Classes

### Actora402

#### Constructors

##### Constructor

> **new Actora402**(`config`): [`Actora402`](#actora402)

###### Parameters

###### config

[`Actora402Config`](#actora402config)

###### Returns

[`Actora402`](#actora402)

#### Methods

##### requireSubscription()

> **requireSubscription**(`agentId`, `address`, `opts?`): `Promise`\<`void`\>

Require active subscription — or throw with auto-pay info.

Usage:
  await x402.requireSubscription(agentId, address, { planIds: [1,2,3] })

On success, returns silently.
On failure, throws ActoraError with paymentInfo populated
so the caller can auto-pay via wallet/X402.

###### Parameters

###### agentId

`number`

###### address

`` `0x${string}` ``

###### opts?

###### planIds?

`number`[]

###### Returns

`Promise`\<`void`\>

##### subscribeAndWait()

> **subscribeAndWait**(`planId`, `price`, `payToken`): `Promise`\<`number`\>

Subscribe to a plan + wait for receipt.
Returns subscriptionId from the Subscribed event.

NOTE: For ERC20 plans, the caller must approve token spending
BEFORE calling this method. Use X402 SDK or wagmi's useWriteContract
for the approve step.

###### Parameters

###### planId

`number`

###### price

`bigint`

###### payToken

`` `0x${string}` ``

###### Returns

`Promise`\<`number`\>

***

### SubscriptionManager

#### Constructors

##### Constructor

> **new SubscriptionManager**(`config`): [`SubscriptionManager`](#subscriptionmanager)

###### Parameters

###### config

[`SubscriptionConfig`](#subscriptionconfig)

###### Returns

[`SubscriptionManager`](#subscriptionmanager)

#### Methods

##### cancel()

> **cancel**(`subscriptionId`): `Promise`\<`` `0x${string}` ``\>

Cancel subscription. ERC8004SubscriptionManager settles payments immediately.

###### Parameters

###### subscriptionId

`number`

###### Returns

`Promise`\<`` `0x${string}` ``\>

##### createPlan()

> **createPlan**(`params`): `Promise`\<[`CreatePlanResult`](#createplanresult)\>

Create a subscription plan for an agent.

###### Parameters

###### params

[`CreatePlanParams`](#createplanparams)

###### Returns

`Promise`\<[`CreatePlanResult`](#createplanresult)\>

(planId parsed from PlanCreated event)

##### createPlanAndSubscribe()

> **createPlanAndSubscribe**(`params`): `Promise`\<[`CreatePlanResult`](#createplanresult) & [`SubscribeResult`](#subscriberesult)\>

One-step createPlan + subscribe (two transactions).
Saves the caller one round of plan lookup when the plan does not exist yet.

###### Parameters

###### params

[`CreatePlanParams`](#createplanparams)

###### Returns

`Promise`\<[`CreatePlanResult`](#createplanresult) & [`SubscribeResult`](#subscriberesult)\>

##### getPlan()

> **getPlan**(`planId`): `Promise`\<[`PlanDetail`](#plandetail)\>

Get full plan details; `creator` is the identity owner of `agentId`.

###### Parameters

###### planId

`number`

###### Returns

`Promise`\<[`PlanDetail`](#plandetail)\>

##### getPlatformFeeBps()

> **getPlatformFeeBps**(): `Promise`\<`number`\>

Get the default platform fee in basis points (250 = 2.5%). Actora currently sets this to 0.

###### Returns

`Promise`\<`number`\>

##### getSubscription()

> **getSubscription**(`subscriber`, `agentId`): `Promise`\<[`AgentSubscription`](core.md#agentsubscription) \| `null`\>

Latest subscription of `subscriber` for `agentId`.

ERC8004SubscriptionManager indexes subscriptions by ID only, so this scans
`getUserSubscriptions(subscriber)`. Prefers an active, non-expired entry;
otherwise falls back to the newest one.

###### Parameters

###### subscriber

`` `0x${string}` ``

###### agentId

`number`

###### Returns

`Promise`\<[`AgentSubscription`](core.md#agentsubscription) \| `null`\>

##### getSubscriptionDetail()

> **getSubscriptionDetail**(`subscriptionId`): `Promise`\<[`SubscriptionDetail`](#subscriptiondetail)\>

Full subscription detail (status, usage counters, payment token).

###### Parameters

###### subscriptionId

`number`

###### Returns

`Promise`\<[`SubscriptionDetail`](#subscriptiondetail)\>

##### getUserSubscriptions()

> **getUserSubscriptions**(`user`): `Promise`\<`number`[]\>

All subscription IDs owned by a wallet.

###### Parameters

###### user

`` `0x${string}` ``

###### Returns

`Promise`\<`number`[]\>

##### hasActiveSubscription()

> **hasActiveSubscription**(`subscriber`, `agentId`): `Promise`\<`boolean`\>

###### Parameters

###### subscriber

`` `0x${string}` ``

###### agentId

`number`

###### Returns

`Promise`\<`boolean`\>

##### isTokenWhitelisted()

> **isTokenWhitelisted**(`token`): `Promise`\<`boolean`\>

Check whether an ERC-20 token is accepted by the plan price oracle.

###### Parameters

###### token

`` `0x${string}` ``

###### Returns

`Promise`\<`boolean`\>

##### subscribe()

> **subscribe**(`planId`, `opts?`): `Promise`\<[`SubscribeResult`](#subscriberesult)\>

Subscribe to a plan.
For ETH plans: pass valueWei = plan.price.
For ERC20 plans: auto-detects from plan.payToken, calls approve + subscribe.
                   User must have approved this contract for plan.price tokens.

###### Parameters

###### planId

`number`

###### opts?

###### approveTokenFirst?

`boolean`

###### valueWei?

`bigint`

###### Returns

`Promise`\<[`SubscribeResult`](#subscriberesult)\>

SubscribeResult — subscriptionId/nextBillingDate/subscriber parsed
         from the SubscriptionCreated event (no longer hardcoded to 0).

## Interfaces

### Actora402Config

#### Properties

##### publicClient

> **publicClient**: `object`

##### subscriptionManagerAddress

> **subscriptionManagerAddress**: `` `0x${string}` ``

##### walletClient

> **walletClient**: `object`

***

### CreatePlanParams

#### Properties

##### agentId

> **agentId**: `number`

##### description?

> `optional` **description?**: `string`

##### maxUsage?

> `optional` **maxUsage?**: `bigint`

Max usage per billing period (0 = unlimited).

##### name?

> `optional` **name?**: `string`

Plan name — required on-chain (non-empty). Defaults to `Plan #<agentId>`.

##### payToken?

> `optional` **payToken?**: `` `0x${string}` ``

ERC20 pay token; default zero address = native token.

##### period

> **period**: `"day"` \| `"week"` \| `"month"` \| `"year"` \| `"quarter"`

Must be one of: day | week | month | quarter | year.

##### planType?

> `optional` **planType?**: [`PlanType`](#plantype-3)

0=Subscription (default), 1=UsageBased, 2=Hybrid.

##### price?

> `optional` **price?**: `bigint`

Recurring price in wei / token units. Required unless planType=1.

##### totalUsageLimit?

> `optional` **totalUsageLimit?**: `bigint`

Total usage limit (0 = unlimited).

##### usagePrice?

> `optional` **usagePrice?**: `bigint`

Per-use price. Required when planType is 1 or 2.

***

### CreatePlanResult

#### Properties

##### planId

> **planId**: `number`

##### txHash

> **txHash**: `` `0x${string}` ``

***

### PlanDetail

#### Properties

##### active

> **active**: `boolean`

##### agentId

> **agentId**: `number`

##### billingPeriod

> **billingPeriod**: `number`

##### creator

> **creator**: `` `0x${string}` ``

Agent owner, derived via `identityRegistry.ownerOf(agentId)`.

##### description

> **description**: `string`

##### maxUsage

> **maxUsage**: `bigint`

Max usage per billing period (0 = unlimited).

##### name

> **name**: `string`

##### payToken

> **payToken**: `` `0x${string}` ``

ERC-20 pay token; address(0) = native token.

##### period

> **period**: `string`

Billing period name: day | week | month | quarter | year.

##### planId

> **planId**: `number`

##### planType

> **planType**: [`PlanType`](#plantype-3)

##### platformFeePercentage

> **platformFeePercentage**: `number`

Platform fee snapshot in basis points (100 = 1%).

##### price

> **price**: `bigint`

Alias of `subscriptionPrice` (kept for existing callers).

##### subscriptionPrice

> **subscriptionPrice**: `bigint`

##### totalUsageLimit

> **totalUsageLimit**: `bigint`

Total usage limit for usage-based plans (0 = unlimited).

##### trialDays

> **trialDays**: `number`

Always 0 — ERC8004SubscriptionManager has no trial period.

##### usagePrice

> **usagePrice**: `bigint`

***

### SubscribeResult

#### Properties

##### agentId

> **agentId**: `number`

##### nextBillingDate

> **nextBillingDate**: `number`

Unix timestamp (seconds) of the next scheduled charge.

##### subscriber

> **subscriber**: `` `0x${string}` ``

##### subscriptionId

> **subscriptionId**: `number`

##### txHash

> **txHash**: `` `0x${string}` ``

***

### SubscriptionConfig

#### Properties

##### contractAddress

> **contractAddress**: `` `0x${string}` ``

##### publicClient

> **publicClient**: `object`

##### walletClient

> **walletClient**: `object`

***

### SubscriptionDetail

#### Properties

##### agentId

> **agentId**: `number`

##### amountPaid

> **amountPaid**: `bigint`

##### currentPeriodUsage

> **currentPeriodUsage**: `bigint`

##### endDate

> **endDate**: `number`

##### lastPaymentDate

> **lastPaymentDate**: `number`

##### nextBillingDate

> **nextBillingDate**: `number`

Next charge date. Usage-based plans keep this at the start date.

##### payToken

> **payToken**: `` `0x${string}` ``

##### period

> **period**: `string`

Billing period name: day | week | month | quarter | year.

##### planId

> **planId**: `number`

##### planType

> **planType**: [`PlanType`](#plantype-3)

##### remainingUsage

> **remainingUsage**: `bigint`

##### startedAt

> **startedAt**: `number`

##### status

> **status**: `number`

0=Active, 1=Cancelled, 2=Expired, 3=PaymentFailed, 4=Suspended

##### subscriber

> **subscriber**: `` `0x${string}` ``

##### subscriptionId

> **subscriptionId**: `number`

##### totalUsage

> **totalUsage**: `bigint`

## Type Aliases

### PlanType

> **PlanType** = `0` \| `1` \| `2`

PlanType enum: 0=Subscription, 1=UsageBased, 2=Hybrid.

***

### SubscriptionPeriod

> **SubscriptionPeriod** = *typeof* [`SUBSCRIPTION_PERIODS`](#subscription_periods)\[`number`\]

## Variables

### SUBSCRIPTION\_PERIODS

> `const` **SUBSCRIPTION\_PERIODS**: readonly \[`"day"`, `"week"`, `"month"`, `"quarter"`, `"year"`\]

***

### SUBSCRIPTION\_VERSION

> `const` **SUBSCRIPTION\_VERSION**: `"0.3.0"` = `'0.3.0'`

***

### ZERO\_ADDRESS

> `const` **ZERO\_ADDRESS**: `Address` = `'0x0000000000000000000000000000000000000000'`

## Functions

### guardSubscription()

> **guardSubscription**(`manager`, `user`, `agentId`): `Promise`\<[`AgentSubscription`](core.md#agentsubscription)\>

#### Parameters

##### manager

[`SubscriptionManager`](#subscriptionmanager)

##### user

`` `0x${string}` ``

##### agentId

`number`

#### Returns

`Promise`\<[`AgentSubscription`](core.md#agentsubscription)\>
