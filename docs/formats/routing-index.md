# routing-index.json

Maps an HTTP method and path template to the operation that serves it, so that a request can be routed to one operation. Where several operations share a method and path, the entry says how to tell them apart.

Location: `routing-index.json` at the repository root. Maintained by `tools/update-operations` (see [CONTRIBUTING.md](../../CONTRIBUTING.md)) and edited by hand where it needs judgement; not a derived file.

## Keys

| Key | Type | Meaning |
| --- | --- | --- |
| `document` | string | `"routing-index"`. |
| `entries` | array | One entry per distinct method and path. 1,210 entries. |

Every entry has these three keys and then one of three shapes:

| Key | Type | Meaning |
| --- | --- | --- |
| `method` | string | `GET`, `POST`, `DELETE`, `PATCH`, `PUT` or `HEAD`. |
| `path` | string | The path template, equal to the contract `path` of every operation the entry names. No query string. |
| `plane` | string | `Fabric`, `PowerBI`, `OneLake` or `Graph` (in-file spelling). |

### Plain entry (1,154 entries: 861 Fabric, 290 Power BI, 3 Graph)

| Key | Type | Meaning |
| --- | --- | --- |
| `id` | string | The one operation on this method and path. |

### Flag entry: released and preview or beta twins (23 entries, all Fabric)

Two operations share the method and path and differ by a boolean query flag.

| Key | Type | Meaning |
| --- | --- | --- |
| `flag` | string | The query parameter that selects the twin: `beta` (19 entries) or `preview` (4). |
| `options` | array of 2 | The twins, released first. |
| `options[].value` | string or null | The flag value that selects this twin: `"false"`, `"true"`, or `null` when the released twin has no such parameter at all. Always written as a string, although the contract member is a boolean. |
| `options[].id` | string | The operation. |

In 6 entries the options are `"false"` and `"true"`; in the other 17 they are `null` and `"true"`: the 4 `livySessions` entries (`fabric/421`/`423`, `516`/`518`, `595`/`596`, `611`/`613`), the 4 admin domain entries (`fabric/58`/`60`, `59`/`61`, `62`/`64`, `63`/`65`), and 9 entries whose released twin is a successor of the beta (`fabric/759`/`165`, `760`/`166`, `780`/`453`, `781`/`455`, `792`/`659`, `808`/`660`, `826`/`345`, `827`/`346`, `828`/`454`).

### Selector entry (33 entries: 30 OneLake, 3 Fabric)

The 3 Fabric entries are the `DELETE`, `GET` and `PUT` of the Playbook section path `/v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}`, whose operations differ by their fixed `resource` query value (`fabric/917` to `927`).

| Key | Type | Meaning |
| --- | --- | --- |
| `selector_options` | array | The operations on this method and path, in ascending id order. 96 options in all: 85 OneLake, 11 Fabric. |
| `selector_options[].id` | string | The operation. |
| `selector_options[].conditions` | array | What the request must look like for this operation, sorted by `name`. Empty means any request. |
| `conditions[].location` | string | `query` or `header`. |
| `conditions[].name` | string | The query parameter or header name. |
| `conditions[].operator` | string | `equals` (87: 76 OneLake, 11 Fabric), `present` (21) or `absent` (375). |
| `conditions[].value` | string | Only with `equals`: the required value. |

## Invariants

All of these hold today.

- Every operation in `index.json` appears exactly once (as `id`, an option or a selector option), and every id named exists. 1,154 + 46 + 96 = 1,296 (the three Graph lists use the plain shape). A retired operation keeps its entry: of the 29 retired operations, 13 are the beta or preview option of a flag entry whose released option replaces them, `fabric/705` has a plain entry, and the 15 OneLake ones are selector options (`onelake/10` the only option of `HEAD /`).
- Each method and path pair appears once. Entries are sorted by `method`, then `path`.
- `method` and `path` equal the contract's `method` and `path` for every operation named; `plane` equals the contract's `plane`.
- In a flag entry, a twin with a string `value` has a required boolean query member named `flag` in its contract, and its `what-it-does.md` front matter `path` ends in `?{flag}={value}`. A twin with `null` has no query in its front matter path and no such member, except `fabric/827`, whose contract has an optional `beta` query member that the caller sets.
- In a selector entry, every `equals` condition matches a `fixed_value` the operation's contract gives that member, and every `present` condition names a required member of the contract. No condition says `absent` for a required member. An `absent` condition names a member the contract does not accept, or an optional member that sends the request to a sibling whenever it is sent: `action` on `onelake/44` (its values select `46` and `47`), `resource` on `onelake/57` (its values select `60` and `61`), and `x-ms-rename-source` on `onelake/60` and `61` (it selects `57`). No two options of one entry have the same conditions.
- Power BI, Fabric and Graph single operations use the plain shape. OneLake uses the selector shape for every entry, including the 21 entries with one option. Fabric uses it only for the 3 Playbook section entries.

## What the MCP does with it

`packages/server-core/src/catalog/indexes.ts` (`readSelectors`) reads `entries` when the catalog is created. For each flag entry it attaches `{flag, value}` to each option's operation; for each selector entry it attaches `{conditions}`. The catalog returns this as `selector` in `operation_search` and `operation_describe` results (`src/catalog/search.ts`). It maps `plane` to the plane directory through the planes found in the contracts.

- Plain entries, `method`, `path` and `document` are not read. No consumer code routes a request by method and path; the MCP addresses operations by `<plane-directory>/<id>` only.
- A missing or unreadable file, invalid JSON, or a missing `entries` fails catalog creation: selection fails at launch and install or update refuses the commit.
- Condition objects are passed to the client as they are, so a new key or operator is shown but not interpreted.

## Example

One entry of each shape:

```json
{
  "method": "DELETE",
  "path": "/v1.0/myorg/datasets/{datasetId}",
  "plane": "PowerBI",
  "id": "92"
}
```

```json
{
  "method": "GET",
  "path": "/v1/admin/domains",
  "plane": "Fabric",
  "flag": "preview",
  "options": [
    { "value": null, "id": "62" },
    { "value": "true", "id": "64" }
  ]
}
```

```json
{
  "method": "DELETE",
  "path": "/{workspaceGUID}/{itemGUID}/{itemRelativePath}",
  "plane": "OneLake",
  "selector_options": [
    { "id": "1", "conditions": [ { "location": "query", "name": "comp", "operator": "equals", "value": "immutabilityPolicies" } ] },
    { "id": "42", "conditions": [ { "location": "query", "name": "comp", "operator": "absent" } ] }
  ]
}
```

(The file itself writes each object over several lines.)

## Open questions

- A `Path_Create` request that sends both `x-ms-rename-source` and `resource` matches no option: `onelake/57` requires `resource` to be `absent`, and `onelake/60` and `61` require `x-ms-rename-source` to be `absent`, although all three contracts accept both members. Each condition separates its option from a sibling, and the source specs do not say whether such a request is a rename or a create, so which condition should give way is not recorded.
- OneLake uses the selector shape for its 21 single-operation entries, 16 of them with an empty condition list (the `/delta/…`, `/iceberg/…`, `/api/v2/…/endpoints` and `/common/v1/…/additionalMetadata` table APIs), where the other planes use the plain shape. Why 5 single options carry conditions that nothing else on their path needs is not recorded.
- Hosts are not part of the key. Method and path are unique today across both OneLake hosts, but nothing in the format would separate two operations with the same method and path on different hosts.
- `options[].value` is a string while the contract flag is a boolean.
