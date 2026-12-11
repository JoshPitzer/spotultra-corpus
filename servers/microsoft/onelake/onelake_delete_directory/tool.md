Deletes a folder of the `context` item; with `recursive` true, everything in it too. For one file use `onelake_delete_file`.

The deletion is sent immediately and cannot be undone: get the person's agreement first, naming what the folder holds.

```json
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_delete_directory","arguments":{"path":"Files/raw/2025","recursive":true},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'Lakehouse' or Type eq 'Warehouse' or Type eq 'KQLDatabase'"}`: `itemId` is the item `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

Required: `path`.

| Parameter | Use it when | Example |
|---|---|---|
| `path` | Always: the folder. | `"Files/raw/2025"` |
| `recursive` | The folder is not empty. | `true` |
| `workspaceId` | Never: ignored; set `context.workspaceId`. | omit |
| `itemId` | Never: ignored; set `context.itemId`. | omit |

## Reply → next call

| Reply shows | Do |
|---|---|
| "Successfully deleted directory: <path>" | Done. |
| "A conflict occurred." | The folder has contents: after the person agrees, call again with `recursive: true`. |
| "The requested path or resource was not found." | No such folder. |
| `upstream_discovery_failed` "…endpoint lookup answered HTTP 404…" | The item has no OneLake storage (semantic model, report) or the IDs are wrong: put a Lakehouse, Warehouse, KQL database, Eventhouse or Ontology id in `context.itemId`. |
