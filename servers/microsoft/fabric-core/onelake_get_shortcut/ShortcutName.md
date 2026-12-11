The shortcut's name.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_get_shortcut","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","ShortcutPath":"Files","ShortcutName":"Sales"}}
```

Error `EntityNotFound`, `NotFound`, `Shortcut <name> is not found`: no such name in `ShortcutPath`.
