Lists the entity types of the `context` Ontology: description, backing table, key properties, and each property's data type and source column. Entity relationships are not included; rules: `list_ontology_rules`.

```json
{"mode":"call","server_id":"microsoft/ontology","tool":"list_ontology_entities","arguments":{},"context":{"workspaceId":"<workspace id>","itemId":"<ontology id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'Ontology'"}`: `itemId` is the ontology `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

Required: none.

| Parameter | Use it when | Example |
|---|---|---|
| `entityName` | Only one entity. | `"Store"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `structuredContent.values[]` with `name`, `backingTable`, `keyProperties`, `properties[]` (`name`, `dataType`, `backingConfiguration.valueColumn` `{table,column}`) | Ask about the data with `ask_ontology`, using these names. |
| `values: []` | The ontology has no entities, or none has that name. |
| `upstream_protocol_error` -32601 "The requested resource could not be found" (`EntityNotFound`) | `context.itemId` is not an item in that workspace: use the Ontology item's id. |
| `upstream_http_error` 500, -32603 "The server was unable to complete your request due to an internal error" | `context.itemId` is another item type (e.g. a Lakehouse): use an Ontology item id. |
| `context_required` | Add `context` with `workspaceId` and the Ontology `itemId`. |
