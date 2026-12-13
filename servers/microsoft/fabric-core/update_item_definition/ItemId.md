The item whose definition to replace (GUID), from `list_items` `value[].id`.

```json
{"server_id":"microsoft/fabric-core","tool":"update_item_definition","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<item id>","Details":{"definition":{"parts":[{"path":"pipeline-content.json","payload":"<base64>","payloadType":"InlineBase64"}]}}}}
```

- Find it: by name, `spotultra/api-operations` `operation_plan` resolves it when the job goes on past the lookup; to look it up alone, `list_items` with the same `WorkspaceId` gives `value[].id`; `search_catalog` finds an item by name across workspaces.
