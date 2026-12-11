The workspace (GUID) whose shortcut cache to clear.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_reset_shortcut_cache","arguments":{"WorkspaceId":"<workspace id>"}}
```

- Find it: `list_workspaces` gives `value[].id`; `search_catalog` gives an item's `value[].hierarchy.workspace.id`.
- GUID only; no gateway `context` on fabric-core.

Errors: `ExternalShortcutCacheDisabled` (cache off), `WorkspaceNotFound` `The provided workspace was not found`.
