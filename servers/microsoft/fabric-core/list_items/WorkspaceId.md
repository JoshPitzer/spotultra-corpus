The workspace to list (GUID), from `list_workspaces` `value[].id`.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"list_items","arguments":{"WorkspaceId":"<workspace id>"}}
```

- Find it: `list_workspaces` gives `value[].id`; `search_catalog` gives an item's `value[].hierarchy.workspace.id`.
- Goes in `arguments`. This server takes no gateway `context`: sending `context` gives `context_invalid`, and it cannot stand in for `WorkspaceId`.
