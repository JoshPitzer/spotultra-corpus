Lists the table schemas (Iceberg namespaces) of the `context` item. To see the tables in one, use `onelake_get_namespace`.

It answers `[["dbo"]]` for every item that resolves, including an Ontology or a SQL analytics endpoint: it does not prove the item has tables.

```json
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_list_namespaces","arguments":{},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'Lakehouse' or Type eq 'Warehouse' or Type eq 'KQLDatabase'"}`: `itemId` is the item `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

Required: none.

| Parameter | Use it when | Example |
|---|---|---|
| `workspaceId` | Never: ignored; set `context.workspaceId`. | omit |
| `itemId` | Never: ignored; set `context.itemId`. | omit |

## Reply → next call

| Reply shows | Do |
|---|---|
| `{"namespaces":[["dbo"]],"next-page-token":null}` | Tables of a schema: `onelake_get_namespace {"namespace":"dbo"}`. |
| `upstream_discovery_failed` "…endpoint lookup answered HTTP 404…" | The item has no OneLake storage (semantic model, report) or the IDs are wrong: put a Lakehouse, Warehouse, KQL database, Eventhouse or Ontology id in `context.itemId`. |
| `context_required` | Add `context` with `workspaceId` and `itemId`. |
