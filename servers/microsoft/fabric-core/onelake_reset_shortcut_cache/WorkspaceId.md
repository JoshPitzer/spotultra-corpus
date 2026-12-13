The workspace (GUID) whose shortcut cache to clear.

```json
{"server_id":"microsoft/fabric-core","tool":"onelake_reset_shortcut_cache","arguments":{"WorkspaceId":"<workspace id>"}}
```

- Find it: by name, `spotultra/api-operations` `operation_plan` resolves it when the job goes on to a REST operation; otherwise, `list_workspaces` gives `value[].id`; `search_catalog` gives an item's `value[].hierarchy.workspace.id`.
- GUID only; no gateway `context` on fabric-core.

Errors: `ExternalShortcutCacheDisabled` (cache off), `WorkspaceNotFound` `The provided workspace was not found`.
