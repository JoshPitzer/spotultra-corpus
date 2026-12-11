Creates a folder in the `context` item, with any missing parent folders. This server cannot upload file content: see `onelake_get_upload_instructions`.

Sent immediately: get the person's agreement first.

```json
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_create_directory","arguments":{"path":"Files/raw/2026"},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
```

Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'Lakehouse' or Type eq 'Warehouse' or Type eq 'KQLDatabase'"}`: `itemId` is the item `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.

## Parameters

Required: `path`.

| Parameter | Use it when | Example |
|---|---|---|
| `path` | Always: the folder to create. | `"Files/raw/2026"` |
| `workspaceId` | Never: ignored; set `context.workspaceId`. | omit |
| `itemId` | Never: ignored; set `context.itemId`. | omit |

## Reply → next call

| Reply shows | Do |
|---|---|
| "Successfully created directory: <path>" | Done. Also the reply when the folder already existed; its contents are kept. |
| "A conflict occurred." | A part of `path` is an existing file: choose another path. |
| `upstream_discovery_failed` "…endpoint lookup answered HTTP 404…" | The item has no OneLake storage (semantic model, report) or the IDs are wrong: put a Lakehouse, Warehouse, KQL database, Eventhouse or Ontology id in `context.itemId`. |
