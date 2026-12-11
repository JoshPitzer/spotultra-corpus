The workspace that holds the items and the folder (GUID). Items cannot move between workspaces.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"bulk_move_items","arguments":{"WorkspaceId":"<workspace id>","Details":{"items":["<item id>"]}}}
```

- Find it: `list_workspaces` gives `value[].id`; `search_catalog` gives an item's `value[].hierarchy.workspace.id`.
- Goes in `arguments`; this server takes no gateway `context`.
