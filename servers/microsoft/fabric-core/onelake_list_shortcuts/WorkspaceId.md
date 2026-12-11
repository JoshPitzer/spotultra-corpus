The item's workspace (GUID).

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_list_shortcuts","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>"}}
```

- Find it: `list_workspaces` gives `value[].id`; `search_catalog` gives an item's `value[].hierarchy.workspace.id`.
- GUID only; no gateway `context` on fabric-core.

Errors: not a GUID: text `Invalid arguments for tool onelake_list_shortcuts`. Unknown workspace: `EntityNotFound` `The entity could not be found`.
