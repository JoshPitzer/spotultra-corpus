Returns one shortcut's name, folder and target, by folder and name. To find shortcuts or their folders, use `onelake_list_shortcuts`.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_get_shortcut","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","ShortcutPath":"Files","ShortcutName":"Sales"}}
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
| `name`, `path`, `target` (`target.type` e.g. `OneLake`) | Done. |
| `EntityNotFound`, `NotFound`, `Shortcut <name> is not found` | Wrong name or folder: list with `onelake_list_shortcuts`. |
| `EntityNotFound`: `Item '<id>' is not found in workspace '<id>'` | Wrong `ItemId`, or an item without OneLake storage. |
