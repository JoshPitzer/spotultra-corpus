The operation to run and its fields. Item fields are lists, even for one item.

```json
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"named_expression_operations","arguments":{"request":{"operation":"List"}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"named_expression_operations","arguments":{"request":{"operation":"Get","references":[{"name":"Region"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"named_expression_operations","arguments":{"request":{"operation":"Create","definitions":[{"name":"Base","kind":"M","expression":"let Source = 1 in Source","queryGroupName":"Shared"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"named_expression_operations","arguments":{"request":{"operation":"CreateParameter","definitions":[{"name":"Region","kind":"M","expression":"East"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"named_expression_operations","arguments":{"request":{"operation":"UpdateParameter","definitions":[{"name":"Region","kind":"M","expression":"West"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"named_expression_operations","arguments":{"request":{"operation":"Rename","renameDefinitions":[{"currentName":"Base","newName":"Base Query"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"named_expression_operations","arguments":{"request":{"operation":"Delete","references":[{"name":"Base Query"}]}}}
```

| `operation` | Required | Optional |
|---|---|---|
| `List` | – | – |
| `Get`, `Delete`, `ExportTMDL` | `references[].name` | – |
| `Create` | `definitions[]` with `name`, `kind` (`M`), `expression` | `description`, `queryGroupName` (an existing query group) |
| `Update` | `definitions[].name` | `expression`, `description`, `queryGroupName` |
| `CreateParameter`, `UpdateParameter` | `definitions[]` with `name`, `kind` (`M`), `expression` (the value) | `description` |
| `Rename` | `renameDefinitions[]` with `currentName`, `newName` | – |
| `Help` | – | – |

- `operation` is case-insensitive; keys are camelCase as shown (a `"Operation"` key is refused by the gateway). `connectionName` is optional everywhere.
- `CreateParameter`/`UpdateParameter` always make a required **Text** parameter and quote the value for you: `"expression":"East"` gives `"East" meta [IsParameterQuery=true, Type="Text", ...]`. Passing `"\"East\""` stores the quotes inside the value. For another type, use `Create` with the full M, e.g. `42 meta [IsParameterQuery=true, Type="Number", IsParameterQueryRequired=true]`.
- `options`: default `{"continueOnError":false,"useTransaction":true}`.

Errors (per item in `results[]`):
- `Kind is required for creating named expressions`
