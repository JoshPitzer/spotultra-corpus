Deletes one shortcut. The target's data stays; folders created for the shortcut stay too.

Deletes immediately and cannot be undone: get the person's agreement first.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_delete_shortcut","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","ShortcutPath":"Files","ShortcutName":"Sales"}}
```

## Parameters

Required: `WorkspaceId`, `ItemId`, `ShortcutPath`, `ShortcutName`.

| Parameter | Use it when | Example |
|---|---|---|
| `WorkspaceId` | Always: the item's workspace. | `"<workspace id>"` |
| `ItemId` | Always: the item holding the shortcut. | `"<lakehouse id>"` |
| `ShortcutPath` | Always: the folder the shortcut is in, without its name. | `"Files"` |
| `ShortcutName` | Always: the shortcut's name. | `"Sales"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| Only `RequestId` and `Date` text, no error | Deleted. |
| `EntityNotFound`, `ShortcutNotFound`, `Shortcut <name> is not found` | Wrong name or folder: check with `onelake_list_shortcuts`. |
