Runs or validates one DAX query against the connected semantic model; can run it as security roles or as another user. Read-only.

For plain data questions `microsoft/powerbi` `ExecuteQuery` needs no connection and takes up to 4 queries. Use this tool to check DAX without running it (`Validate`), to test row-level security (`impersonation`), or when you are already connected for authoring.

It works through a connection from `connection_operations` `ConnectFabric` (last used if `connectionName` is omitted).

```json
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"dax_query_operations","arguments":{"request":{"operation":"Execute","query":"EVALUATE Sales","maxRows":100}}}
```

## Parameters

Required: `request` with `operation`.

| Parameter | Use it when | Example |
|---|---|---|
| `request` | Always: the operation and its fields. | `{"operation":"Validate","query":"EVALUATE Sales"}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `Execute`: `data.columns`, `data.rows` (objects keyed `Table[Column]`), `rowCount` | Done. |
| `data.isTruncated: true`, warning `truncated at the MaxRows limit` | More rows exist: raise `maxRows` (≤ 5000) or aggregate in DAX. |
| `Validate`: `data.isValid: true`, `expectedColumns` | The query is valid; nothing was run. |
| `isValid: false` or `DAX query execution failed: ...` | Fix the DAX: the message gives line and column. |
| `You are not a member of any of the roles specified ...` | The role does not exist, or the impersonated user is not its member. |
| `No connectionName provided and no last used connection available` or `Connection '<name>' not found.` | The connection is gone: `connection_operations` `ConnectFabric`, then repeat. |
