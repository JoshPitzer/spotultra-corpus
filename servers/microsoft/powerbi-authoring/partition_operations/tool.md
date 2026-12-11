Creates, reads, changes, renames, refreshes and deletes table partitions (the source query or expression of a table's data) in the connected semantic model.

Use it for multi-partition tables and partition-level source edits; `table_operations` `Update` changes the source of a single-partition table, and its `RefreshWithAPI` refreshes a whole table.

Writes and refreshes are applied in the service immediately: get the person's agreement first. It works through a connection from `connection_operations` `ConnectFabric` (last used if `connectionName` is omitted).

```json
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"partition_operations","arguments":{"request":{"operation":"List","filter":{"tableName":"Sales"}}}}
```

## Parameters

Required: `request` with `operation`.

| Parameter | Use it when | Example |
|---|---|---|
| `request` | Always: the operation and its fields. | `{"operation":"RefreshWithAPI","tableName":"Sales","partitionName":"Sales 2026","refreshType":"Full"}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| Empty `content`, `isError: false` | The write succeeded. |
| `Update` warning `table column mappings were not` updated | If the source's columns changed, fix them with `column_operations`. |
| `RefreshWithAPI`: `data.requestId` | Poll `CheckStatusOfRefreshWithAPI` until `data.status` is `Completed`. Start no other refresh of the model meanwhile. |
| `summary` and `results[]`, `isError: true` | Some items failed: `results[].message` names each cause. With warning `Transaction rolled back`, nothing was saved. |
| `No connectionName provided and no last used connection available` or `Connection '<name>' not found.` | The connection is gone: `connection_operations` `ConnectFabric`, then repeat. |
