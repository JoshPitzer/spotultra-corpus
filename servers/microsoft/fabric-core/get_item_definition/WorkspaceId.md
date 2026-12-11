The workspace that holds the item (GUID).

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"get_item_definition","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<item id>"}}
```

- Find it: `list_workspaces` gives `value[].id`; `search_catalog` gives an item's `value[].hierarchy.workspace.id`.
- Goes in `arguments`; this server takes no gateway `context`.
