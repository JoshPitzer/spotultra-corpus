The folder the shortcut is in, without the shortcut's name: the `path` of a `onelake_list_shortcuts` record.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_get_shortcut","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","ShortcutPath":"Files","ShortcutName":"Sales"}}
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_get_shortcut","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","ShortcutPath":"Files/raw/2026","ShortcutName":"Sales"}}
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_get_shortcut","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","ShortcutPath":"/Tables","ShortcutName":"Sales"}}
```

- A leading `/` (as list replies show it) is accepted.
- Including the name (`Files/Sales`) gives `Shortcut <name> is not found`.
