Returns a text file's content (CSV, JSON, logs) in the reply. For binary files (Parquet, images) use `onelake_download_file`, which returns them base64.

```json
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_read_file","arguments":{"path":"Files/raw/regions.csv"},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'Lakehouse' or Type eq 'Warehouse' or Type eq 'KQLDatabase'"}`: `itemId` is the item `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

Required: `path`.

| Parameter | Use it when | Example |
|---|---|---|
| `path` | Always: the file. | `"Files/raw/regions.csv"` |
| `workspaceId` | Never: ignored; set `context.workspaceId`. | omit |
| `itemId` | Never: ignored; set `context.itemId`. | omit |

## Reply → next call

| Reply shows | Do |
|---|---|
| `Content`, `ContentLength`, `ContentType`, `ETag` | Done. Binary content comes back garbled: use `onelake_download_file`. |
| `Content: ""` and `ContentLength: 0` | `path` is a folder or an empty file: check with `onelake_list_files`. |
| "The requested path or resource was not found." | No such file. |
| `upstream_discovery_failed` "…endpoint lookup answered HTTP 404…" | The item has no OneLake storage (semantic model, report) or the IDs are wrong: put a Lakehouse, Warehouse, KQL database, Eventhouse or Ontology id in `context.itemId`. |
