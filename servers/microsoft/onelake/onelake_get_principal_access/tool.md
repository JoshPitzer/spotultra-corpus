Meant to report the signed-in user's read, write and execute access on the `context` item.

Not reliable: it answered `canRead`, `canWrite` and `canExecute` `false` with empty `owner` and `permissions` for a user who was reading and writing that item. To learn whether access works, try the read or write itself.

```json
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_get_principal_access","arguments":{},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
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
| `canRead: false` etc. | Do not tell the person they lack access on this basis: test with `onelake_list_files`. |
| `upstream_discovery_failed` "…endpoint lookup answered HTTP 404…" | The item has no OneLake storage (semantic model, report) or the IDs are wrong: put a Lakehouse, Warehouse, KQL database, Eventhouse or Ontology id in `context.itemId`. |
