The workspace that holds the item (GUID).

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"update_item_definition","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<item id>","Details":{"definition":{"parts":[{"path":"pipeline-content.json","payload":"<base64>","payloadType":"InlineBase64"}]}}}}
```

- Find it: `list_workspaces` gives `value[].id`; `search_catalog` gives an item's `value[].hierarchy.workspace.id`.
- Goes in `arguments`; this server takes no gateway `context`.
