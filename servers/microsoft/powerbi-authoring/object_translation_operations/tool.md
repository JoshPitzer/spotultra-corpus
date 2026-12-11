Creates, reads, changes and deletes translated captions, descriptions and display folders of model objects (model, table, column, measure, hierarchy, level, KPI) in a culture of the connected semantic model.

Cultures themselves are `culture_operations`; `createCultureIfNotExists` here adds a missing one.

Writes are saved to the model in the service immediately: get the person's agreement first. It works through a connection from `connection_operations` `ConnectFabric` (last used if `connectionName` is omitted).

```json
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"object_translation_operations","arguments":{"request":{"operation":"Create","definitions":[{"cultureName":"de-DE","createCultureIfNotExists":true,"objectType":"Column","tableName":"Sales","columnName":"Region","property":"Caption","value":"Region (DE)"}]}}}
```

## Parameters

Required: `request` with `operation`.

| Parameter | Use it when | Example |
|---|---|---|
| `request` | Always: the operation and its fields. | `{"operation":"List","filter":{"cultureName":"de-DE"}}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| Empty `content`, `isError: false` | The write succeeded. |
| `Missing required identification properties for <type>: <field>` | Add the field that names the object. |
| `summary` and `results[]`, `isError: true` | Some items failed: `results[].message` names each cause. With warning `Transaction rolled back`, nothing was saved. |
| `No connectionName provided and no last used connection available` or `Connection '<name>' not found.` | The connection is gone: `connection_operations` `ConnectFabric`, then repeat. |
