Creates, reads, changes, renames, moves and deletes measures in the connected semantic model, and exports one as TMDL.

To run DAX use `dax_query_operations`; for columns use `column_operations`. To move a measure to another table use `Move`, not `Update`.

Writes are saved to the model in the service immediately: get the person's agreement first. It works through a connection from `connection_operations` `ConnectFabric` (last used if `connectionName` is omitted).

```json
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"measure_operations","arguments":{"request":{"operation":"Create","definitions":[{"name":"Sales Double","tableName":"Sales","expression":"[Total Amount] * 2","formatString":"#,0"}]}}}
```

## Parameters

Required: `request` with `operation`.

| Parameter | Use it when | Example |
|---|---|---|
| `request` | Always: the operation and its fields. | `{"operation":"List","filter":{"tableNames":["Sales"]}}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| Empty `content`, `isError: false` | The write succeeded. |
| `warnings`: `persisted but has state=SemanticError: ...` | The measure was saved with a broken expression: fix it with `Update`. |
| `summary` and `results[]`, `isError: true` | Some items failed: `results[].message` names each cause. With warning `Transaction rolled back`, nothing was saved (items marked `(rolled back)` too): fix and send all again. |
| `List`: `warnings` `Results truncated: Showing 3 of 4 measures` | Raise `filter.maxResults` or filter. |
| `No connectionName provided and no last used connection available` or `Connection '<name>' not found.` | The connection is gone: `connection_operations` `ConnectFabric`, then repeat. |
