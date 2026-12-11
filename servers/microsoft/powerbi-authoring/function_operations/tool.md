Creates, reads, changes, renames and deletes DAX user-defined functions in the connected semantic model.

Measures are `measure_operations`; to call a function, use it in DAX (`dax_query_operations`).

Needs compatibility level 1702 or higher (`database_operations` `Update`) and at least one table in the model. Writes are saved to the model in the service immediately: get the person's agreement first. It works through a connection from `connection_operations` `ConnectFabric` (last used if `connectionName` is omitted).

```json
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"function_operations","arguments":{"request":{"operation":"Create","definitions":[{"name":"Double","expression":"(x : NUMERIC) => x * 2","description":"Doubles a number"}]}}}
```

## Parameters

Required: `request` with `operation`.

| Parameter | Use it when | Example |
|---|---|---|
| `request` | Always: the operation and its fields. | `{"operation":"List"}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| Empty `content`, `isError: false` | The write succeeded. |
| `warnings`: `persisted but has state=SemanticError` | Saved with a broken expression: fix it with `Update`. |
| `The database compatibility level of 1604 is below the minimal compatability level of 1702` | Raise the level with `database_operations` `Update` (it cannot be lowered again), after the person agrees. |
| `Transaction commit failed` with `A function can only be added on databases which have at least one table.` | Create a table first. |
| `summary` and `results[]`, `isError: true` | Some items failed: `results[].message` names each cause. With warning `Transaction rolled back`, nothing was saved. |
| `No connectionName provided and no last used connection available` or `Connection '<name>' not found.` | The connection is gone: `connection_operations` `ConnectFabric`, then repeat. |
