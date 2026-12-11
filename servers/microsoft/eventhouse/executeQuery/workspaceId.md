The GUID of the workspace that holds the KQL database `itemId`.

```json
{"mode":"call","server_id":"microsoft/eventhouse","tool":"executeQuery","arguments":{"workspaceId":"<workspace id>","itemId":"<kql database id>","kqlQuery":"Sales | take 10","maxRecords":10}}
```

- Find it: the item's `value[].hierarchy.workspace.id` in the `search_catalog` reply that gave `itemId` (see `itemId`), or `microsoft/fabric-core` `list_workspaces`.
- Must be the database's own workspace.
- Error `upstream_protocol_error` -32600 `Not authorized to request mwc token for one or more artifacts: <item id> WorkspacePermissions: .`: the database is not in this workspace, or the person cannot open it.
