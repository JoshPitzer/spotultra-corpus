The folder the shortcut is in, without its name: the `path` of a `onelake_list_shortcuts` record.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_delete_shortcut","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","ShortcutPath":"Files","ShortcutName":"Sales"}}
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_delete_shortcut","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","ShortcutPath":"/Files/raw/2026","ShortcutName":"Sales"}}
```

- A leading `/` is accepted.
- Subfolders created with the shortcut are not removed.
