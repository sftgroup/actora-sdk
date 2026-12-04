[**@actora/sdk**](index.md)

***

[@actora/sdk](index.md) / skills

# skills

## Interfaces

### BrowserAction

#### Properties

##### description?

> `optional` **description?**: `string`

Natural language description (fallback when no selector)

##### selector?

> `optional` **selector?**: `string`

CSS selector or text content of the target element

##### type

> **type**: `"type"` \| `"click"` \| `"extract"` \| `"scroll"` \| `"navigate"` \| `"hover"` \| `"press"` \| `"select"` \| `"back"` \| `"forward"` \| `"getInfo"`

##### value?

> `optional` **value?**: `string`

Value for 'type' / 'select' actions, URL for 'navigate', key for 'press', px for 'scroll'

***

### BrowserActionResult

#### Properties

##### error?

> `optional` **error?**: `string`

##### result?

> `optional` **result?**: `string`

##### success

> **success**: `boolean`

## Functions

### executeBrowserAction()

> **executeBrowserAction**(`action`): [`BrowserActionResult`](#browseractionresult)

Execute a single browser action directly in the DOM.

#### Parameters

##### action

[`BrowserAction`](#browseraction)

#### Returns

[`BrowserActionResult`](#browseractionresult)

***

### extractAccessibleDOM()

> **extractAccessibleDOM**(): `string`

Extract a text-based DOM representation from the current page.
Returns a simplified DOM tree with only interactive and text-containing elements.

#### Returns

`string`

***

### sleep()

> **sleep**(`ms`): `Promise`\<`void`\>

Wait for a delay (async pacing helper for agent loops).

#### Parameters

##### ms

`number`

#### Returns

`Promise`\<`void`\>
