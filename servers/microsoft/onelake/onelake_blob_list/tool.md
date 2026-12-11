Lists every blob under a path prefix at all depths, flat, with size, content type and last modified, up to `maxResults`. For one folder level with owner and permissions, use `onelake_list_files`.

```json
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_blob_list","arguments":{"prefix":"Files/raw/"},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'Lakehouse' or Type eq 'Warehouse' or Type eq 'KQLDatabase'"}`: `itemId` is the item `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

Required: none, but give `prefix`.

| Parameter | Use it when | Example |
|---|---|---|
| `prefix` | Always: the folder to list, ending in `/`. | `"Files/raw/"` |
| `maxResults` | More or fewer than 100 blobs. | `500` |
| `workspaceId` | Never: ignored; set `context.workspaceId`. | omit |
| `itemId` | Never: ignored; set `context.itemId`. | omit |

## Reply → next call

| Reply shows | Do |
|---|---|
| `Blobs[]` with `Name`, `ContentLength`, `ContentType` | `Name` starts with `<item id>/`: drop it to use as a path. Folders appear as 0-byte blobs. |
| As many blobs as `maxResults` | There is no continuation: more may exist. Raise `maxResults` or narrow `prefix`. |
| `Blobs: []` | Nothing under that prefix. |
| `upstream_discovery_failed` "…endpoint lookup answered HTTP 404…" | The item has no OneLake storage (semantic model, report) or the IDs are wrong: put a Lakehouse, Warehouse, KQL database, Eventhouse or Ontology id in `context.itemId`. |
