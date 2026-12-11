Creates, reads, changes, renames and deletes user hierarchies (drill paths such as Year > Month > Date) and their levels in the connected semantic model.

For the columns the levels use, see `column_operations`; for calendars (time intelligence) use `calendar_operations`.

Writes are saved to the model in the service immediately: get the person's agreement first. It works through a connection from `connection_operations` `ConnectFabric` (last used if `connectionName` is omitted).

```json
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"user_hierarchy_operations","arguments":{"request":{"operation":"Create","definitions":[{"tableName":"Date","name":"Calendar","levels":[{"name":"Year","columnName":"Year"},{"name":"Month","columnName":"Month"}]}]}}}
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
| `Transaction commit failed. ... no changes were saved to the server.` | Nothing was saved, but `List`/`Get` on this connection may still show the change. Fix the cause in `warnings` and send again. |
| `summary` and `results[]`, `isError: true` | Some items failed: `results[].message` names each cause. With warning `Transaction rolled back`, nothing was saved. |
| `No connectionName provided and no last used connection available` or `Connection '<name>' not found.` | The connection is gone: `connection_operations` `ConnectFabric`, then repeat. |
