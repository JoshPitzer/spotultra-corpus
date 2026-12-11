The workspace that holds the item (GUID).

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"update_item","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<item id>","Details":{"displayName":"Sales v2"}}}
```

- Find it: `list_workspaces` gives `value[].id`; `search_catalog` gives an item's `value[].hierarchy.workspace.id`.
- Goes in `arguments`; this server takes no gateway `context`.
