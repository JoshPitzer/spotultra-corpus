Deletes one file of the `context` item through the Blob API; same result as `onelake_delete_file`. It cannot delete a folder that has contents: use `onelake_delete_directory`.

The deletion is sent immediately and cannot be undone: get the person's agreement first.

```json
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_blob_delete","arguments":{"path":"Files/raw/old.csv"},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'Lakehouse' or Type eq 'Warehouse' or Type eq 'KQLDatabase'"}`: `itemId` is the item `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

Required: `path`.

| Parameter | Use it when | Example |
|---|---|---|
| `path` | Always: the file. | `"Files/raw/old.csv"` |
| `workspaceId` | Never: ignored; set `context.workspaceId`. | omit |
| `itemId` | Never: ignored; set `context.itemId`. | omit |

## Reply → next call

| Reply shows | Do |
|---|---|
| "Successfully deleted blob: <path>" | Done. |
| "The requested path or resource was not found." | No such file, or already deleted. |
| "A conflict occurred." | `path` is a folder with contents: use `onelake_delete_directory`. |
| `upstream_discovery_failed` "…endpoint lookup answered HTTP 404…" | The item has no OneLake storage (semantic model, report) or the IDs are wrong: put a Lakehouse, Warehouse, KQL database, Eventhouse or Ontology id in `context.itemId`. |
