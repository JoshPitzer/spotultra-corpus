Creates, reads, changes, renames and deletes calendars (time-intelligence definitions on a date table) and their column groups in the connected semantic model.

For drill paths use `user_hierarchy_operations`; to mark a classic date table use `table_operations` `MarkAsDateTable`.

Needs compatibility level 1701 or higher (`database_operations` `Update`). Writes are saved to the model in the service immediately: get the person's agreement first. It works through a connection from `connection_operations` `ConnectFabric` (last used if `connectionName` is omitted).

```json
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"calendar_operations","arguments":{"request":{"operation":"Create","definitions":[{"name":"Fiscal","tableName":"Date","initialColumnGroups":[{"groupType":"TimeUnitAssociation","timeUnitAssociation":{"timeUnit":"Year","primaryColumnName":"Year"}},{"groupType":"TimeUnitAssociation","timeUnitAssociation":{"timeUnit":"Date","primaryColumnName":"Date"}}]}]}}}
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
| `The database compatibility level of 1604 is below the minimal compatability level of 1701` | Raise the level with `database_operations` `Update` (it cannot be lowered again), after the person agrees. |
| `Transaction commit failed. ... no changes were saved to the server.` | Nothing was saved: the cause is in `warnings`. |
| `summary` and `results[]`, `isError: true` | Some items failed: `results[].message` names each cause. |
| `No connectionName provided and no last used connection available` or `Connection '<name>' not found.` | The connection is gone: `connection_operations` `ConnectFabric`, then repeat. |
