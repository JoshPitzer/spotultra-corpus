Creates, reads, changes, renames, reorders and deletes calculation groups and their calculation items (e.g. time-intelligence variants applied to any measure) in the connected semantic model.

Ordinary measures are `measure_operations`; a calculation group is a special table, listed by `table_operations` too.

Writes are saved to the model in the service immediately: get the person's agreement first. `CreateGroup` also sets the model's `discourageImplicitMeasures` to true (Power BI then stops offering implicit sums of columns); `model_operations` `Update` can set it back. It works through a connection from `connection_operations` `ConnectFabric` (last used if `connectionName` is omitted).

```json
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"calculation_group_operations","arguments":{"request":{"operation":"CreateGroup","groupDefinitions":[{"name":"Scale","precedence":1,"calculationItems":[{"name":"Current","expression":"SELECTEDMEASURE()"},{"name":"Double","expression":"SELECTEDMEASURE() * 2"}]}]}}}
```

## Parameters

Required: `request` with `operation`.

| Parameter | Use it when | Example |
|---|---|---|
| `request` | Always: the operation and its fields. | `{"operation":"ListGroups"}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| Empty `content`, `isError: false` | The write succeeded. |
| `warnings`: `Failed to begin transaction: ... the model has pending changes ... Operations will proceed without transaction protection.` | The write was still saved, but a failure in a batch would not roll back the rest. |
| `summary` and `results[]`, `isError: true` | Some items failed: `results[].message` names each cause. |
| `No connectionName provided and no last used connection available` or `Connection '<name>' not found.` | The connection is gone: `connection_operations` `ConnectFabric`, then repeat. |
