Creates, reads, changes, renames and deletes columns (data and calculated) in tables of the connected semantic model, and exports one as TMDL.

For whole tables use `table_operations`; for measures `measure_operations`.

Writes are saved to the model in the service immediately: get the person's agreement first. It works through a connection from `connection_operations` `ConnectFabric` (last used if `connectionName` is omitted).

```json
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"column_operations","arguments":{"request":{"operation":"List","filter":{"tableNames":["Sales"]}}}}
```

## Parameters

Required: `request` with `operation`.

| Parameter | Use it when | Example |
|---|---|---|
| `request` | Always: the operation and its fields. | `{"operation":"Get","references":[{"tableName":"Sales","name":"Region"}]}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| Empty `content`, `isError: false` | The write succeeded. |
| `warnings`: `Refresh required: ... values have not been computed yet` | A calculated column is empty (`state: CalculationNeeded`) until refreshed: `table_operations` or `model_operations` `RefreshWithAPI` with `refreshType: Calculate`, after the person agrees. |
| `summary` and `results[]`, `isError: true` | Some items failed: `results[].message` names each cause. With warning `Transaction rolled back`, nothing was saved. |
| `No connectionName provided and no last used connection available` or `Connection '<name>' not found.` | The connection is gone: `connection_operations` `ConnectFabric`, then repeat. |
