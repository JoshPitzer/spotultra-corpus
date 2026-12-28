# Enums

Shared value lists. A contract member (request or response) that takes one of a fixed set of values names its list with `enum_ref`; value-source files use the same numbers. Each list is stored once and reused by every operation that needs it.

Location: `enum/{n}/enum.json` and `enum/{n}/mapping.json` for `n` = 1 to 460 and 462, plus the register `enum/index-enum.md`. Maintained by `tools/update-operations` (see [CONTRIBUTING.md](../../CONTRIBUTING.md)) and edited by hand where it needs judgement; not a derived file.


## enum/{n}/enum.json

| Key | Type | Meaning |
| --- | --- | --- |
| `document` | string | `"enum"`. |
| `id` | integer | The enum number; equals the folder name. |
| `name` | string | A label: the member's name plus a number. Ids 1 to 221 number each name separately (`State 01`, `State 02`); ids from 222 append the enum id (`Type 231`). |
| `type` | string | `string` (455), `integer` (4) or `boolean` (2). |
| `closed` | boolean | `true` (189): the service returns no value outside `values`. `false` (272): `values` are the known values and others may occur. |
| `values` | array | The values, each of `type`. No duplicates, never empty. |
| `deprecated_values` | array | Optional, never empty. Values Microsoft documents as deprecated, moved out of `values`; they stay valid wherever the enum is used. Each entry is `{value, reason, replacement?}`: `value` of the enum's `type`, not in `values` and listed once; `reason`, what Microsoft says, in a sentence of at most 200 characters; `replacement`, where there is one, a value in `values`. 2 enums: `Group` in 207 and 234 (the workspace type of `power-bi/28`, `29` and `30`), replaced by `Workspace`. |

## enum/{n}/mapping.json

| Key | Type | Meaning |
| --- | --- | --- |
| `document` | string | `"enum-mapping"`. |
| `id` | integer | The enum number; equals the folder name. |
| `usage` | array | Every contract member that names this enum. Empty for 23 retired enums. 2,904 entries. |
| `usage[].plane_id` | string | The operation, `<plane-directory>/<id>` (`fabric/1`). |
| `usage[].member` | string | The member: `response:` (2,293), `body:` (560), `query_parameters:` (36) or `header_parameters:` (15), then the path with `[]` for array elements and `.` for nested members (`response:value[].state`). |

## enum/index-enum.md

A Markdown register with one heading, `# The enum register`, and one table row per enum: `id`, `Name`, `Type`, `Closed`, `Values` (count), `plane/ids` (distinct operations in `usage`), `Members` (entries in `usage`), `Status` (`active` or `retired`). It is a summary of the two JSON files and holds nothing they do not. Each row is derived from them by this rule:

| Column | Value |
| --- | --- |
| `id` | The enum number; one row per enum folder. |
| `Name`, `Type`, `Closed` | `name`, `type` and `closed` from `enum.json`. |
| `Values` | The number of `values` in `enum.json`. |
| `plane/ids` | The number of distinct `plane_id` in `mapping.json` `usage`. |
| `Members` | The number of entries in `mapping.json` `usage`. |
| `Status` | `retired` when `usage` is empty, otherwise `active`. |

## Invariants

All of these hold today unless listed under Open questions.

- Folders run from 1 to 460 with no gaps, and 462; each holds exactly `enum.json` and `mapping.json`; `id` in both equals the folder.
- Every `enum_ref` in every contract and value-source file names an existing enum. `tools/check-corpus` enforces this for the contracts (check `enum-refs`).
- Every contract member that names an enum has the same `type` as the enum (check `enum-refs`).
- `mapping.json` lists exactly the contract members that name the enum, each once. It does not list value-source references. `tools/check-corpus` enforces that every entry names an operation in the index and a member of its contract that names the enum, and that no entry repeats another (check `enum-usage`), and that every contract member that names an enum is listed in that enum's `mapping.json` (check `enum-mapping`).
- An enum is `retired` in the register exactly when its `usage` is empty (22: 2, 11, 12, 13, 48, 55, 87, 128, 129, 145, 153, 219, 220, 221, 257, 270, 288, 289, 312, 315, 318, 413). Retired enums are kept, not deleted.
- The register has one row per enum, and each row's counts equal the JSON files (check `enum-register`).
- Every `deprecated_values` follows the rules under `enum.json` above, which are the ones Spotultra MCP applies when it reads an enum (check `enum-deprecated-values`).

## What the MCP does with it

- `packages/server-core/src/execution/resolve.ts` reads `enum.json` for every `enum_ref` in a contract whenever that operation is loaded. It requires `id` to equal the number, `type` to be `string`, `integer`, `number` or `boolean`, `closed` to be a boolean and `values` to be an array of strings, numbers, booleans or `null`; otherwise every operation that uses the enum refuses with `operation_enum_invalid`. `document` and `name` are not read; other keys are ignored.
- `packages/server-core/src/requests/slots.ts` gives each request input its `permitted_values` and `values_closed`, and refuses the form (`request_enum_unavailable`) if the enum's `type` differs from the member's.
- `packages/server-core/src/responses/scalars.ts`: for a `closed` enum, a response value outside `values` is a contract violation and the response is refused. For an open enum, unknown values pass.
- `packages/servers/api-operations/src/composition/planning.ts` reads `values` to offer the allowed values of a `fixed_values` input in a plan.
- `mapping.json` and `index-enum.md` are never read. They are installed (the package ships the whole `enum/` folder) but no consumer code opens them.
- Size limit: 16 KiB per `enum.json` (`enum_max_bytes` in `packages/server-core/config/execution/settings.json`). The largest today is `enum/220`, 4,322 bytes.

## Example

`enum/1/enum.json`:

```json
{
  "document": "enum",
  "id": 1,
  "name": "State 01",
  "type": "string",
  "closed": false,
  "values": [
    "Active",
    "Inactive"
  ]
}
```

`enum/1/mapping.json`, first two of eleven entries:

```json
{
  "document": "enum-mapping",
  "id": 1,
  "usage": [
    { "plane_id": "fabric/1", "member": "response:value[].state" },
    { "plane_id": "fabric/3", "member": "response:state" }
  ]
}
```

Register row:

```
| 1 | State 01 | string | false | 2 | 11 | 11 | active |
```

## Open questions

- `usage` is in plane, id and member order in 400 of 461 files; the other 61 follow no stated order.
- Two naming schemes are in use (see `name`). Nothing reads `name`, so it has no effect, but it is not a stable label.
- A change to these shapes cannot be signalled to the MCP; see [../compatibility.md](../compatibility.md).
