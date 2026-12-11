Lists the `context` Ontology's business rules: name, natural-language statement, referenced entities with their properties, and referenced entity relationships. For entity definitions use `list_ontology_entities`.

```json
{"mode":"call","server_id":"microsoft/ontology","tool":"list_ontology_rules","arguments":{},"context":{"workspaceId":"<workspace id>","itemId":"<ontology id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'Ontology'"}`: `itemId` is the ontology `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

Required: none.

| Parameter | Use it when | Example |
|---|---|---|
| `entityNames` | Only rules that reference certain entities. | `["Store"]` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `structuredContent.values[]` with `name`, `statement`, `referencedEntities[]` (`entity`, `propertyScope`, `properties`), `referencedRelationships[]` | Done. Questions that depend on a rule: `ask_ontology`. |
| `values: []` | No rules, or none references those entities. |
| `upstream_protocol_error` -32601 "The requested resource could not be found" (`EntityNotFound`) | `context.itemId` is not an item in that workspace: use the Ontology item's id. |
| `upstream_http_error` 500, -32603 "The server was unable to complete your request due to an internal error" | `context.itemId` is another item type (e.g. a Lakehouse): use an Ontology item id. |
| `context_required` | Add `context` with `workspaceId` and the Ontology `itemId`. |
