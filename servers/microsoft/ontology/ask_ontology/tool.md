Answers a business question in plain language from the `context` Ontology's entities, rules and bound data, or writes a query for it. To see what the ontology models, use `list_ontology_entities` and `list_ontology_rules`.

```json
{"mode":"call","server_id":"microsoft/ontology","tool":"ask_ontology","arguments":{"request":"What is the total revenue of stores in each region?"},"context":{"workspaceId":"<workspace id>","itemId":"<ontology id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'Ontology'"}`: `itemId` is the ontology `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

Required: `request`.

| Parameter | Use it when | Example |
|---|---|---|
| `request` | Always: one focused question or code request. | `"Total store revenue per region"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| Text answer, often a Markdown table | Done. Business rules are applied (e.g. a rule's threshold). |
| Text with only a query | A code request: run it where it targets. |
| "I can't determine …" and what the ontology models | The data is not modeled: ask about what it lists, or tell the person. |
| `_meta.conversationId` | Nothing can be sent back with it: a follow-up must restate the scope and earlier IDs in `request`. |
| `upstream_protocol_error` -32601 "The requested resource could not be found" (`EntityNotFound`) | `context.itemId` is not an item in that workspace: use the Ontology item's id. |
| `upstream_http_error` 500, -32603 "The server was unable to complete your request due to an internal error" | `context.itemId` is another item type (e.g. a Lakehouse): use an Ontology item id. |
| `context_required` | Add `context` with `workspaceId` and the Ontology `itemId`. |
