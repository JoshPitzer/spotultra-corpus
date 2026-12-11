Creates semantic models in a Fabric workspace, lists the workspace's models, updates database properties and exports a whole database as TMDL or TMSL.

Use `Create` to make a new model (`model_operations` `Create` is not implemented on this hosted server). For the model object inside a database (name `Model`, culture, defaults) use `model_operations`; for tables and other objects use their own tools. There is no delete.

`Create` and `Update` change the service immediately: get the person's agreement first. Except `Create`, it works through a connection from `connection_operations` `ConnectFabric` (last used if `connectionName` is omitted).

```json
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"database_operations","arguments":{"request":{"operation":"List"}}}
```

## Parameters

Required: `request` with `operation`.

| Parameter | Use it when | Example |
|---|---|---|
| `request` | Always: the operation and its fields. | `{"operation":"Create","createDefinition":{"workspaceName":"<workspace name>","databaseName":"Sales"}}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `List`: `data[]` with `id`, `name`, `compatibilityLevel`, `state` | Every semantic model in the connection's workspace. |
| `Create`: `ConnectionName`, `SemanticModelUrl`, model ID in `Message` | Created and connected; it is now the last-used connection. |
| Empty `content`, `isError: false` | `Update` succeeded: check with `List`. |
| `resource.text` | The export; cut at `maxReturnCharacters` without a flag. |
| `No connectionName provided and no last used connection available` or `Connection '<name>' not found.` | The connection is gone: `connection_operations` `ConnectFabric`, then repeat. |
