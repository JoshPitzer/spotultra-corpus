Creates, reads, renames and deletes perspectives (named subsets of the model) and sets which tables, columns, measures and hierarchies each one shows.

The objects themselves are managed with `table_operations`, `column_operations`, `measure_operations` and `user_hierarchy_operations`; this tool only adds or removes them from a perspective.

Writes are saved to the model in the service immediately: get the person's agreement first. It works through a connection from `connection_operations` `ConnectFabric` (last used if `connectionName` is omitted).

```json
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"perspective_operations","arguments":{"request":{"operation":"Create","definitions":[{"name":"Sales view","description":"For sales users"}]}}}
```

## Parameters

Required: `request` with `operation`.

| Parameter | Use it when | Example |
|---|---|---|
| `request` | Always: the operation and its fields. | `{"operation":"AddTables","perspectiveName":"Sales view","tables":[{"tableName":"Sales","includeAll":true}]}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| Empty `content`, `isError: false` | The write succeeded. |
| `Table '<t>' not found in perspective '<p>'` | Add the table with `AddTables` first, then its column, measure or hierarchy. |
| `summary` and `results[]`, `isError: true` | Some items failed: `results[].message` names each cause. With warning `Transaction rolled back`, nothing was saved. |
| `No connectionName provided and no last used connection available` or `Connection '<name>' not found.` | The connection is gone: `connection_operations` `ConnectFabric`, then repeat. |
