Creates, reads, changes, renames, activates, deactivates and deletes relationships between tables of the connected semantic model, and finds a table's relationships.

`table_operations` `GetSchema` also lists a table's relationships.

Writes are saved to the model in the service immediately and change query results: get the person's agreement first. It works through a connection from `connection_operations` `ConnectFabric` (last used if `connectionName` is omitted).

```json
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"relationship_operations","arguments":{"request":{"operation":"Create","definitions":[{"name":"Sales to Region","fromTable":"Sales","fromColumn":"Region","toTable":"Region","toColumn":"Key"}]}}}
```

## Parameters

Required: `request` with `operation`.

| Parameter | Use it when | Example |
|---|---|---|
| `request` | Always: the operation and its fields. | `{"operation":"Find","references":[{"name":"Sales"}]}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| Empty `content`, `isError: false` | The write succeeded. |
| `Activate`/`Deactivate`: `data.state: CalculationNeeded` | Done; the relationship takes effect after a `Calculate` refresh (`model_operations` `RefreshWithAPI`). |
| `summary` and `results[]`, `isError: true` | Some items failed: `results[].message` names each cause. With warning `Transaction rolled back`, nothing was saved. |
| `No connectionName provided and no last used connection available` or `Connection '<name>' not found.` | The connection is gone: `connection_operations` `ConnectFabric`, then repeat. |
