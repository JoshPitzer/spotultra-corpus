Returns the Blob URL and az, azcopy and Python commands to upload a local file yourself; it accepts no content and writes nothing. This server has no upload tool. To upload through the gateway instead, use `spotultra/api-operations` `operation_call` `onelake/15` with the base64 file in `body:$root`.

```json
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_get_upload_instructions","arguments":{"path":"Files/raw/sales.csv"},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'Lakehouse' or Type eq 'Warehouse' or Type eq 'KQLDatabase'"}`: `itemId` is the item `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

Required: `path`.

| Parameter | Use it when | Example |
|---|---|---|
| `path` | Always: the destination file. | `"Files/raw/sales.csv"` |
| `sizeBytes` | You want the size shown in the reply. | `52428800` |
| `contentType` | You want the MIME type in the reply's link. | `"text/csv"` |
| `overwrite` | The file may already exist and should be replaced. | `true` |
| `workspaceId` | Never: ignored; set `context.workspaceId`. | omit |
| `itemId` | Never: ignored; set `context.itemId`. | omit |

## Reply → next call

| Reply shows | Do |
|---|---|
| `resource_link` `uri` and `_meta` (`method` PUT, `tokenAudience` `https://storage.azure.com`) | Run one of the commands in the text from the person's machine. The text says the file "exceeds the 4 MB inline limit" whatever the size. |
| Upload done | Check with `onelake_list_files`. |
| `upstream_discovery_failed` "…endpoint lookup answered HTTP 404…" | The item has no OneLake storage (semantic model, report) or the IDs are wrong: put a Lakehouse, Warehouse, KQL database, Eventhouse or Ontology id in `context.itemId`. |
