What happens when a shortcut with the same `Details.name` already exists in `Details.path`. `Abort` (default) or `CreateOrOverwrite`.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_create_shortcut","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","Details":{"name":"Sales","path":"Files","target":{"oneLake":{"workspaceId":"<workspace id>","itemId":"<target item id>","path":"Tables"}}}}}
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_create_shortcut","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","ShortcutConflictPolicy":"CreateOrOverwrite","Details":{"name":"Sales","path":"Files","target":{"oneLake":{"workspaceId":"<workspace id>","itemId":"<target item id>","path":"Tables"}}}}}
```

- `CreateOrOverwrite`: replaces the existing shortcut's target; the reply shows the new target.
- Omitted or `Abort` on an existing name: error `EntityConflict`, `ShorcutsOperationNotAllowed`, `Shortcut operation set to abort and shortcut with same name already exists.`
