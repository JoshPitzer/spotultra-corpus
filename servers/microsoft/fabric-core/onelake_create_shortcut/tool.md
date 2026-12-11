Creates one OneLake shortcut in a lakehouse `Files` or `Tables` folder, pointing at another storage location. With `ShortcutConflictPolicy` `CreateOrOverwrite` it also replaces an existing shortcut's target. For several shortcuts in one call use `onelake_create_shortcuts_in_bulk`.

Writes are sent immediately: get the person's agreement first.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_create_shortcut","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","Details":{"name":"Sales","path":"Files","target":{"oneLake":{"workspaceId":"<workspace id>","itemId":"<target item id>","path":"Tables"}}}}}
```

## Parameters

Required: `WorkspaceId`, `ItemId`, `Details`.

| Parameter | Use it when | Example |
|---|---|---|
| `WorkspaceId` | Always: the workspace of the item that gets the shortcut. | `"<workspace id>"` |
| `ItemId` | Always: the lakehouse that gets the shortcut. | `"<lakehouse id>"` |
| `ShortcutConflictPolicy` | A shortcut with that name and path may exist and should be replaced. | `"CreateOrOverwrite"` |
| `Details` | Always: name, folder and target. | `{"name":"Sales","path":"Files","target":{"oneLake":{"workspaceId":"<workspace id>","itemId":"<target item id>","path":"Tables"}}}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| Shortcut JSON (`name`, `path`, `target.type`) and a `Location` header | Done. |
| `EntityConflict`, `ShorcutsOperationNotAllowed` | The name exists in that folder: pick another name, or resend with `ShortcutConflictPolicy` `CreateOrOverwrite` if the person agrees. |
| `RequestBodyValidationFailed`: `Target path doesn't exist` | Fix `Details.target.oneLake.path`; check it with `onelake_list_shortcuts` or the target item. |
| `EntityNotFound`: `Item '<id>' is not found in workspace '<id>'` | Wrong `ItemId`, or an item type without OneLake folders (report, semantic model). |
| `arguments_invalid` | Nothing sent: fix the field `violations[].path` names. |
