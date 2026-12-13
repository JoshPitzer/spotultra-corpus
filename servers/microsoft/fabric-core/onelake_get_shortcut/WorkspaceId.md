The workspace (GUID) of the item holding the shortcut.

```json
{"server_id":"microsoft/fabric-core","tool":"onelake_get_shortcut","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","ShortcutPath":"Files","ShortcutName":"Sales"}}
```

- Find it: by name, `spotultra/api-operations` `operation_plan` resolves it when the job goes on past the lookup; to look it up alone, `list_workspaces` gives `value[].id`; `search_catalog` gives an item's `value[].hierarchy.workspace.id`.
- GUID only; no gateway `context` on fabric-core.

Errors: not a GUID: text `Invalid arguments for tool onelake_get_shortcut`. Unknown workspace: `EntityNotFound` `The entity could not be found`.
