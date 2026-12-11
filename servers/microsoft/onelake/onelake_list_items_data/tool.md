Lists the top-level folders of the `context` item: the same reply as `onelake_list_files` without `path`. It lists no tables and no sizes; for tables use `onelake_get_namespace`.

```json
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_list_items_data","arguments":{},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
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
| `Paths[]` (Lakehouse: `Files`, `Tables` and system folders; Warehouse adds `Audit`; KQL database: `Shortcut`, `Tables`) | Drop the `<item id>/` prefix of `Name` and list a folder with `onelake_list_files`. |
| `Paths: []` | The item (SQL analytics endpoint, Activator) exposes no folders. |
| `upstream_discovery_failed` "…endpoint lookup answered HTTP 404…" | The item has no OneLake storage (semantic model, report) or the IDs are wrong: put a Lakehouse, Warehouse, KQL database, Eventhouse or Ontology id in `context.itemId`. |
