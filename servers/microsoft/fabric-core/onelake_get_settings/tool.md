Returns a workspace's OneLake settings: diagnostics, default storage tier and lifecycle, file soft delete. Read it before `onelake_modify_default_tier` or `onelake_modify_diagnostics` to know the value to restore.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_get_settings","arguments":{"WorkspaceId":"<workspace id>"}}
```

## Parameters

Required: `WorkspaceId`.

| Parameter | Use it when | Example |
|---|---|---|
| `WorkspaceId` | Always. | `"<workspace id>"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `diagnostics.status`, `diagnostics.destination` | Diagnostic logging; the destination lakehouse stays listed after it is disabled. |
| `lifecycle.defaultTier` (`Hot`, `Cool`, `Cold`), `lifecycle.policy`, `lifecycle.accessTimeTracking` | Storage tier settings. |
| `fileSoftDelete.status`, `retentionPeriodInDays` | Deleted-file retention. |
| `InsufficientPrivileges`, `UserNotAuthorizedSourceFolder` | Unknown workspace or no access. |

No immutability policy appeared: none was set.
