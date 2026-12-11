The operation to run and its fields. Item fields are lists, even for one item.

```json
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"query_group_operations","arguments":{"request":{"operation":"List"}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"query_group_operations","arguments":{"request":{"operation":"Create","definitions":[{"folder":"Parameters","description":"Report parameters"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"query_group_operations","arguments":{"request":{"operation":"Update","definitions":[{"name":"Parameters","description":"Inputs"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"query_group_operations","arguments":{"request":{"operation":"Delete","references":[{"name":"Parameters"}]}}}
```

| `operation` | Required | Optional |
|---|---|---|
| `List` | – | – |
| `Get`, `Delete`, `ExportTMDL` | `references[].name` | – |
| `Create` | `definitions[].folder` (becomes the name) | `description` |
| `Update` | `definitions[].name` | `description` |
| `Help` | – | – |

- `operation` is case-insensitive; keys are camelCase as shown (a `"Operation"` key is refused by the gateway). `connectionName` is optional everywhere.
- `Create` ignores `name`: the group is named after `folder`. There is no rename.

Errors (per item in `results[]`):
- `Error creating query group with folder '': Folder is required for create operations`
