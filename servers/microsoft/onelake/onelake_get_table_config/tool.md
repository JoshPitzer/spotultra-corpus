Returns one Delta table's columns (name, type, position, nullable), storage location, table id, version and Delta configuration. To find table names first, use `onelake_get_namespace`.

```json
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_get_table_config","arguments":{"tableName":"sales"},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'Lakehouse' or Type eq 'Warehouse' or Type eq 'KQLDatabase'"}`: `itemId` is the item `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

Required: `tableName`.

| Parameter | Use it when | Example |
|---|---|---|
| `tableName` | Always. | `"sales"` |
| `schemaName` | The table is not in `dbo`. | `"finance"` |
| `workspaceId` | Never: ignored; set `context.workspaceId`. | omit |
| `itemId` | Never: ignored; set `context.itemId`. | omit |

## Reply → next call

| Reply shows | Do |
|---|---|
| `columns[]`, `storage_location`, `table_version` | Done. `created_at`/`updated_at` are epoch milliseconds. |
| "The requested path or resource was not found." | Wrong table or schema: list names with `onelake_get_namespace`. |
| `upstream_discovery_failed` "…endpoint lookup answered HTTP 404…" | The item has no OneLake storage (semantic model, report) or the IDs are wrong: put a Lakehouse, Warehouse, KQL database, Eventhouse or Ontology id in `context.itemId`. |
