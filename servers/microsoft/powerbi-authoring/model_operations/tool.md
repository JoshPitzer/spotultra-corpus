Reads and changes the model object of the connected semantic model (properties, statistics, TMDL, verified answers) and starts, checks and cancels data refreshes.

For database-level properties (compatibility level) and new models use `database_operations`; for one table's or partition's refresh you can also use `table_operations` / `partition_operations`.

`Update`, `Rename` and `RefreshWithAPI` change the model in the service immediately: get the person's agreement first. It works through a connection from `connection_operations` `ConnectFabric` (last used if `connectionName` is omitted).

```json
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"model_operations","arguments":{"request":{"operation":"GetStats"}}}
```

## Parameters

Required: `request` with `operation`.

| Parameter | Use it when | Example |
|---|---|---|
| `request` | Always: the operation and its fields. | `{"operation":"RefreshWithAPI","refreshType":"Full"}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `GetStats`: counts and `Tables[]` | Overview of the model; `CompatibilityLevel` too. |
| `RefreshWithAPI`: `data.requestId` | Poll `CheckStatusOfRefreshWithAPI` with it until `data.status` is `Completed` (or failed). Do not start another refresh meanwhile. |
| Empty `content`, `isError: false` | `Update` or `Rename` returned success: check with `Get`. |
| `resource.text` | The TMDL; cut at `maxReturnCharacters` without a flag. |
| `No connectionName provided and no last used connection available` or `Connection '<name>' not found.` | The connection is gone: `connection_operations` `ConnectFabric`, then repeat. |
