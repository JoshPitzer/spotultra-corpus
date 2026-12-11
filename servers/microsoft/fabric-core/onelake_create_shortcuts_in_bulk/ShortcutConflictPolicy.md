What happens to a request whose name already exists in its folder. `Abort` (default) or `CreateOrOverwrite`; applies to every request.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_create_shortcuts_in_bulk","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","Details":{"createShortcutRequests":[{"name":"Sales","path":"Files","target":{"oneLake":{"workspaceId":"<workspace id>","itemId":"<target item id>","path":"Tables"}}},{"name":"Orders","path":"Files","target":{"oneLake":{"workspaceId":"<workspace id>","itemId":"<target item id>","path":"Files/orders"}}}]},"ShortcutConflictPolicy":"CreateOrOverwrite"}}
```

- `Abort`: only that request fails (result `status` `Failed`, `ShorcutsOperationNotAllowed`, `Shortcut operation set to abort and shortcut with same name already exists.`); the others are still created.
- `CreateOrOverwrite`: replaces that shortcut's target.
