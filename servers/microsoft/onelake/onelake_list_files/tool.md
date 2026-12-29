Lists the folders and files under one folder of the `context` item, with size, owner, permissions and ETag. For a flat listing of everything under a prefix, with content types, use `onelake_blob_list`.

```json
{"server_id":"microsoft/onelake","tool":"onelake_list_files","arguments":{"path":"Files"},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'Lakehouse' or Type eq 'Warehouse' or Type eq 'KQLDatabase'"}`: `itemId` is the item `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

Required: none.

| Parameter | Use it when | Example |
|---|---|---|
| `path` | Not the top-level folders. | `"Files/raw"` |
| `recursive` | Also everything in subfolders. | `true` |
| `workspaceId` | Never: ignored; set `context.workspaceId`. | omit |
| `itemId` | Never: ignored; set `context.itemId`. | omit |

## Reply → next call

| Reply shows | Do |
|---|---|
| `Paths` `{columns, rows}`, such as `Name`, `IsDirectory`, `ContentLength` | One row for each file or folder. A field beside `columns` holds for every row. A single entry comes as `Paths[]` with the same fields. `Name` starts with `<item id>/`: drop that prefix to use it as `path` in the next call. |
| `Paths: []` | The folder is empty, or the item (SQL analytics endpoint, Activator) exposes no files. |
| "The requested path or resource was not found." | `path` does not exist: list its parent. |
| "Operation failed. Please contact support if the issue persists." | `path` starts with the item id: remove it. |
| `upstream_discovery_failed` "…endpoint lookup answered HTTP 404…" | The item has no OneLake storage (semantic model, report) or the IDs are wrong: put a Lakehouse, Warehouse, KQL database, Eventhouse or Ontology id in `context.itemId`. |
