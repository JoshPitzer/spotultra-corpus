Creates, reads, changes, renames and deletes tables in the connected semantic model; also field parameters, date-table marking, table refresh, schema and TMDL/TMSL export.

For a table's columns use `column_operations`, for its measures `measure_operations`, for multi-partition tables or partition edits `partition_operations`, for the whole model's refresh `model_operations`.

Writes and refreshes are applied in the service immediately: get the person's agreement first. It works through a connection from `connection_operations` `ConnectFabric` (last used if `connectionName` is omitted).

```json
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"table_operations","arguments":{"request":{"operation":"List"}}}
```

## Parameters

Required: `request` with `operation`.

| Parameter | Use it when | Example |
|---|---|---|
| `request` | Always: the operation and its fields. | `{"operation":"GetSchema","references":[{"name":"Sales"}]}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| Empty `content`, `isError: false` | The write succeeded. |
| `warnings`: `Refresh required: ... values have not been computed yet` | Saved but empty until refreshed: `RefreshWithAPI` with `refreshType: Calculate`, after the person agrees. |
| `RefreshWithAPI`: `data.requestId` | Poll `CheckStatusOfRefreshWithAPI` until `data.status` is `Completed`. Start no other refresh of the model meanwhile. |
| `summary` and `results[]`, `isError: true` | Some items failed: `results[].message` names each cause. With warning `Transaction rolled back`, nothing was saved. |
| `No connectionName provided and no last used connection available` or `Connection '<name>' not found.` | The connection is gone: `connection_operations` `ConnectFabric`, then repeat. |
