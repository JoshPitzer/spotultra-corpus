The operation to run and its fields. Item fields are lists, even for one item.

```json
{"server_id":"microsoft/powerbi-authoring","tool":"function_operations","arguments":{"request":{"operation":"List"}}}
{"server_id":"microsoft/powerbi-authoring","tool":"function_operations","arguments":{"request":{"operation":"Get","references":[{"name":"Double"}]}}}
{"server_id":"microsoft/powerbi-authoring","tool":"function_operations","arguments":{"request":{"operation":"Create","definitions":[{"name":"Double","expression":"(x : NUMERIC) => x * 2"}]}}}
{"server_id":"microsoft/powerbi-authoring","tool":"function_operations","arguments":{"request":{"operation":"Update","definitions":[{"name":"Double","expression":"(x : NUMERIC) => x * 2.0"}]}}}
{"server_id":"microsoft/powerbi-authoring","tool":"function_operations","arguments":{"request":{"operation":"Rename","renameDefinitions":[{"currentName":"Double","newName":"Twice"}]}}}
{"server_id":"microsoft/powerbi-authoring","tool":"function_operations","arguments":{"request":{"operation":"Delete","references":[{"name":"Twice"}]}}}
```

| `operation` | Required | Optional |
|---|---|---|
| `List` | – | – |
| `Get`, `Delete`, `ExportTMDL` | `references[].name` | – |
| `Create` | `definitions[]` with `name`, `expression` (`(param : TYPE) => body`) | `description`, `isHidden` |
| `Update` | `definitions[].name` | `expression`, `description`, `isHidden` |
| `Rename` | `renameDefinitions[]` with `currentName`, `newName` | – |
| `Help` | – | – |

- `operation` is case-insensitive; keys are camelCase as shown (a `"Operation"` key is refused by the gateway). `connectionName` is optional everywhere.
- Call it in DAX by name: `EVALUATE ROW("x", Double(3))`.
- `options`: default `{"continueOnError":false,"useTransaction":true}`.
