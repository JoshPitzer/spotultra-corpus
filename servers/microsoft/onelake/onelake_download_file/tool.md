Returns a file of the `context` item in the reply, text or binary. For text you only want to read, `onelake_read_file` is simpler; for files over 4 MB, `onelake_get_download_instructions`.

```json
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_download_file","arguments":{"path":"Files/raw/sales.parquet"},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'Lakehouse' or Type eq 'Warehouse' or Type eq 'KQLDatabase'"}`: `itemId` is the item `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

Required: `path`.

| Parameter | Use it when | Example |
|---|---|---|
| `path` | Always: the file. | `"Files/raw/sales.parquet"` |
| `workspaceId` | Never: ignored; set `context.workspaceId`. | omit |
| `itemId` | Never: ignored; set `context.itemId`. | omit |

## Reply → next call

| Reply shows | Do |
|---|---|
| `resource` with `mimeType` and `text` | Text files: `text` is the content. Binary files: `text` is the content in base64. The `uri` (`file:///file_<id>.<ext>`) is a label, not a path you can open. |
| "The requested path or resource was not found." | No such file. |
| `upstream_discovery_failed` "…endpoint lookup answered HTTP 404…" | The item has no OneLake storage (semantic model, report) or the IDs are wrong: put a Lakehouse, Warehouse, KQL database, Eventhouse or Ontology id in `context.itemId`. |
