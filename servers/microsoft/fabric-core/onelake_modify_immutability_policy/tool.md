Creates or updates a workspace's OneLake immutability policy: a retention lock that keeps diagnostic logs unchanged for `retentionDays`. Use `onelake_modify_diagnostics` to turn the logs themselves on or off.

Treat it as irreversible: call it only with the person's explicit agreement to the scope and exact days.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_modify_immutability_policy","arguments":{"WorkspaceId":"<workspace id>","Details":{"scope":"DiagnosticLogs","retentionDays":30}}}
```

## Parameters

Required: `WorkspaceId`, `Details`.

| Parameter | Use it when | Example |
|---|---|---|
| `WorkspaceId` | Always: the workspace to lock. | `"<workspace id>"` |
| `Details` | Always: scope and days. | `{"scope":"DiagnosticLogs","retentionDays":30}` |

## Reply → next call

Not verified live (the lock could not be undone in the test workspace). Check the result with `onelake_get_settings`.
