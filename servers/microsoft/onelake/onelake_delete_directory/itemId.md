Ignored: the request always goes to `context.itemId`. Leave it out.

```json
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_delete_directory","arguments":{"path":"Files/raw/2025","recursive":true},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
```

- Ignored as a GUID and as an `itemName.itemType` name; the reply is still for `context.itemId`.
- `context.itemId` accepts: Lakehouse, Warehouse, KQL database, Eventhouse, Ontology. A SQL analytics endpoint or Activator (Reflex) id resolves but lists nothing.

Error `upstream_discovery_failed` "Spotultra could not look up the endpoint of Microsoft OneLake for this item: Microsoft's endpoint lookup answered HTTP 404.": `context.itemId` is a semantic model, report or unknown id.
