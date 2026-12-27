# Items

What a client must send as the definition of a Fabric item: the files it takes and what the structured ones hold. The contracts describe `definition.parts` only as a list of paths and encoded payloads, the same for every item type. An entry here says which paths and which content one type takes. It is stated once for the type, and the operations that create and update it refer to it by number.

Location: `items/index.json` and `items/definition/{n}/`. Maintained by hand: see how to [add](../../CONTRIBUTING.md#add-an-item-definition), [test](../../CONTRIBUTING.md#test-an-item-definition), [audit](../../CONTRIBUTING.md#audit-an-item-definition) and [maintain](../../CONTRIBUTING.md#maintain-an-item-definition) an entry. The MCP installs the folder and shows a definition in the plan of an operation that takes it.

## items/index.json

| Key | Type | Meaning |
| --- | --- | --- |
| `document` | string | `"item-index"`. |
| `last_id` | integer | The highest number ever given to an item, a removed one included. The next item gets the number above it. |
| `items[].id` | integer | The item number; equals the folder name. Never reused. |
| `items[].name` | string | A label in lower case with hyphens. |
| `items[].type` | string | Fabric's own name for the item type, as its API returns it. |
| `items[].collection` | string | The path of the type's collection (`/v1/workspaces/{workspaceId}/sparkJobDefinitions`). The derivation links operations to the item by it. |
| `items[].definition_sources` | array | The pages the entry was written from: `url`, and `read_on` (`YYYY-MM-DD`), the day the page was last read. |
| `retired[]` | array | The items that were removed: `id`, `name`, `type`, and `reason`, why the item was removed. |

`id`, `name`, `type` and `collection` are each unique among `items`. The numbers of `items` and `retired` together are 1 to `last_id`, each once, so a number is never given again. A type that returns gets a new number.

## items/definition/{n}/definition.json

| Key | Type | Meaning |
| --- | --- | --- |
| `document` | string | `"item-definition"`. |
| `id` | integer | The item number; equals the folder name. |
| `note` | string | Optional. What a client must know about the whole definition and no part says. |
| `on_create`, `on_update` | string | Optional. What holds for the whole definition only on a create, or only on an update. |
| `parts[].path` | string | The part's path, relative to the definition: no leading slash and no empty, `.` or `..` segment. `{name}` in it is a placeholder. |
| `parts[].required` | boolean | Optional. The part is always sent. With `formats`, it is always sent with those formats. |
| `parts[].required_on` | string | Optional, in place of `required`. `create` or `update`: the part is always sent on that one, and can be left out of the other. |
| `parts[].described` | boolean | Optional. A file under `parts/` describes the part's content. |
| `parts[].for_file_name_in` | string | Optional. The part is sent for each plain file name given in this top-level member of a described part, under that name. |
| `parts[].formats` | array | Optional. The only values of `definition.format` the part may be sent with, stated or applied by the service when none is given. Not for a part that is accepted whatever the format says. |
| `parts[].note` | string | Optional. What the path does not say and a client must know. |
| `parts[].on_create`, `parts[].on_update` | string | Optional. What holds for the part only on a create, or only on an update. |
| `placeholders[].name` | string | The placeholder, without its braces. Listed once, and used in at least one path. |
| `placeholders[].pattern` | string | Optional. The regular expression the value must match. |
| `placeholders[].refused_extensions` | array | Optional. The file extensions the service refuses. |
| `placeholders[].note` | string | Optional. What the placeholder stands for or must equal, such as an ID used in another file or the item's display name. |

A placeholder that `placeholders` does not list is a name the client chooses.

## Described parts

`items/definition/{n}/parts/{path}`, for each part with `described`: the part's own path, with its sub-folders and its placeholders as written (`parts/definition/pages/{page}/page.json`). It describes the content and is not a sample to send.

| Key | Type | Meaning |
| --- | --- | --- |
| `document` | string | `"item-definition-part"`. |
| `id` | integer | The item number; equals the folder name. |
| `type` | string | Optional. Only `"array"`: the file holds an array, and `members` describes each element. Without it the file holds an object. |
| `note` | string | Optional. What a client must know about the whole file and no member says. |
| `on_create`, `on_update` | string | Optional. What holds for the whole file only on a create, or only on an update. |
| `members[].name`, `members[].type` | string | The member and its JSON type. |
| `members[].required` | boolean | Optional. Without it, and without `required_on`, the member can be left out. |
| `members[].required_on` | string | Optional, in place of `required`. `create` or `update`: the member can be left out of the other. |
| `members[].items` | string | Optional. The type of an array's elements. |
| `members[].values` | array | Optional. The only values the service accepts. |
| `members[].note` | string | Optional. What the name does not say and a client must know. |
| `members[].on_create`, `members[].on_update` | string | Optional. What holds for the member only on a create, or only on an update. |
| `members[].members` | array | Optional. In this same form, the members of the object, of each element of an array whose `items` is `object`, or of the object a string holds as JSON text. |

- `members: []` is an empty object.
- An object whose keys the client chooses has a `note` that starts with "Keyed by", and its `members`, if any, describe each value.
- A structure that repeats itself is described once, and a `note` names where it repeats.
- The file's own type does not matter: YAML and XML are described in the same form. In XML, a member whose name starts with `@` is an attribute.

## What holds for one case only

An operation either makes a new item or replaces the definition of an existing one. `on_create` and `required_on: create` hold for the first, `on_update` and `required_on: update` for the second. A client is shown only what holds for its operation, with `required` in place of `required_on`. For a request that does both, it is shown both as they stand.

A statement for one case needs an operation of that case that takes the item. What holds for both cases stands in `note` and `required`.

## items/definition/{n}/evidence.md

What the entry rests on: the sources, how the service behaved when tested, where it differs from the source, what was not tested, and the decisions made. Required for every item. The MCP does not read it.

## What an entry holds

Everything a client needs to send a correct definition the first time, and nothing else, since every character is sent to a model again on each turn. Each fact is stated once. A part whose content the client designs, such as a script or a report layout, is listed and not described. A note that only repeats its member's name is left out.
