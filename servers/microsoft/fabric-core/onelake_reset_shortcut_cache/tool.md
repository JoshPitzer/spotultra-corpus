Deletes the files a workspace cached while reading shortcuts to external storage; the next reads fetch them again. Works only where the workspace's shortcut cache is turned on.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_reset_shortcut_cache","arguments":{"WorkspaceId":"<workspace id>"}}
```

## Parameters

Required: `WorkspaceId`.

| Parameter | Use it when | Example |
|---|---|---|
| `WorkspaceId` | Always: the workspace whose cache to clear. | `"<workspace id>"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `BadRequest`, `ExternalShortcutCacheDisabled` | The workspace's shortcut cache is off: nothing to reset. |
| `WorkspaceNotFound`, `The provided workspace was not found` | Wrong `WorkspaceId`. |

A successful reset was not seen live: Microsoft says it runs as a long-running operation.
