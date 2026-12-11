Lists the tables in one schema (namespace) of the `context` item, with their storage locations. For one table's columns use `onelake_get_table_config`.

```json
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_get_namespace","arguments":{"namespace":"dbo"},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'Lakehouse' or Type eq 'Warehouse' or Type eq 'KQLDatabase'"}`: `itemId` is the item `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

Required: `namespace`.

| Parameter | Use it when | Example |
|---|---|---|
| `namespace` | Always: the schema. | `"dbo"` |
| `workspaceId` | Never: ignored; set `context.workspaceId`. | omit |
| `itemId` | Never: ignored; set `context.itemId`. | omit |

## Reply → next call

| Reply shows | Do |
|---|---|
| `exists: true` and `tables` | `tables` is a JSON string: parse it for `tables[].name`, `schema_name`, `storage_location`. Columns: `onelake_get_table_config {"tableName":"<name>","schemaName":"<schema>"}`. |
| `"tables":[]` inside `tables` | The schema has no tables. |
| "Namespace '<name>' not found." | Get valid names with `onelake_list_namespaces`. |
| `upstream_discovery_failed` "…endpoint lookup answered HTTP 404…" | The item has no OneLake storage (semantic model, report) or the IDs are wrong: put a Lakehouse, Warehouse, KQL database, Eventhouse or Ontology id in `context.itemId`. |
