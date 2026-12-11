Returns the file's Blob URL and az, azcopy, curl and Python commands to download it yourself; it returns no file content. To get a file up to 4 MB in the reply, use `onelake_download_file`.

```json
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_get_download_instructions","arguments":{"path":"Files/raw/big.parquet"},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'Lakehouse' or Type eq 'Warehouse' or Type eq 'KQLDatabase'"}`: `itemId` is the item `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

Required: `path`.

| Parameter | Use it when | Example |
|---|---|---|
| `path` | Always: the file. | `"Files/raw/big.parquet"` |
| `workspaceId` | Never: ignored; set `context.workspaceId`. | omit |
| `itemId` | Never: ignored; set `context.itemId`. | omit |

## Reply → next call

| Reply shows | Do |
|---|---|
| `resource_link` `uri` and `_meta` (`method` GET, `tokenAudience` `https://storage.azure.com`, `sizeBytes`) | Get a token with `az account get-access-token --resource https://storage.azure.com`, then GET the `uri` with it, as the text shows. The text says "above the 4 MB inline limit" even for small files: trust `sizeBytes`. |
| "The requested path or resource was not found." | The file does not exist: check with `onelake_list_files`. |
| `upstream_discovery_failed` "…endpoint lookup answered HTTP 404…" | The item has no OneLake storage (semantic model, report) or the IDs are wrong: put a Lakehouse, Warehouse, KQL database, Eventhouse or Ontology id in `context.itemId`. |
