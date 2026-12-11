The operation to run and its fields. Item fields are lists, even for one item; relationships are named by `name`.

```json
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"relationship_operations","arguments":{"request":{"operation":"List"}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"relationship_operations","arguments":{"request":{"operation":"Find","references":[{"name":"Sales"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"relationship_operations","arguments":{"request":{"operation":"Create","definitions":[{"name":"Sales to Region","fromTable":"Sales","fromColumn":"Region","toTable":"Region","toColumn":"Key"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"relationship_operations","arguments":{"request":{"operation":"Update","definitions":[{"name":"Sales to Region","crossFilteringBehavior":"BothDirections"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"relationship_operations","arguments":{"request":{"operation":"Deactivate","references":[{"name":"Sales to Region"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"relationship_operations","arguments":{"request":{"operation":"Rename","renameDefinitions":[{"currentName":"Sales to Region","newName":"Sales-Region"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"relationship_operations","arguments":{"request":{"operation":"Delete","references":[{"name":"Sales-Region"}]}}}
```

| `operation` | Required | Optional |
|---|---|---|
| `List` | – | – |
| `Get`, `Delete`, `Activate`, `Deactivate`, `ExportTMDL` | `references[].name` (the relationship) | – |
| `Find` | `references[].name` = a **table** name | – |
| `Create` | `definitions[]` with `name`, `fromTable`, `fromColumn`, `toTable`, `toColumn` | `fromCardinality`/`toCardinality` (default `Many`/`One`), `crossFilteringBehavior` (`OneDirection` default, `BothDirections`), `isActive`, `securityFilteringBehavior`, `relyOnReferentialIntegrity` |
| `Update` | `definitions[].name` | the properties to change |
| `Rename` | `renameDefinitions[]` with `currentName`, `newName` | – |
| `Help` | – | – |

- `operation` is case-insensitive; keys are camelCase as shown (a `"Operation"` key is refused by the gateway). `connectionName` is optional everywhere.
- "from" is the many side, "to" the one side.
- `options`: default `{"continueOnError":false,"useTransaction":true}`.

Errors (per item in `results[]`):
- `From column 'Nope' not found in table 'Sales'`
