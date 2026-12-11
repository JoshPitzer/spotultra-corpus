The GUID of the workspace that holds `itemId`.

```json
{"mode":"call","server_id":"microsoft/warehouse","tool":"execute_query","arguments":{"workspaceId":"<workspace id>","itemId":"<warehouse id>","query":"SELECT 1 AS ok"}}
```

- Find it: the item's `value[].hierarchy.workspace.id` in the `search_catalog` reply that gave `itemId` (see `itemId`), or `microsoft/fabric-core` `list_workspaces`.
- Must be the item's own workspace.
- Error `upstream_protocol_error` -32600 `Not authorized to request mwc token for one or more artifacts: <item id> WorkspacePermissions: .`: the item is not in this workspace, or the person cannot open it.
