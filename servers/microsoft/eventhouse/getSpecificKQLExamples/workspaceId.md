The GUID of the workspace that holds the KQL database `itemId`.

```json
{"mode":"call","server_id":"microsoft/eventhouse","tool":"getSpecificKQLExamples","arguments":{"workspaceId":"<workspace id>","itemId":"<kql database id>","referenceText":"sales by region"}}
```

- Find it: the item's `value[].hierarchy.workspace.id` in the `search_catalog` reply that gave `itemId` (see `itemId`), or `microsoft/fabric-core` `list_workspaces`.
- Must be the database's own workspace, on a paid capacity (F2 or more).
