Sets a workspace's default OneLake storage tier: `Hot`, `Cool` or `Cold`. Read the current one with `onelake_get_settings`.

Applies immediately to the whole workspace: Microsoft says files without their own tier move to the new tier. Get the person's agreement first.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_modify_default_tier","arguments":{"WorkspaceId":"<workspace id>","DefaultTier":"Cool"}}
```

## Parameters

Required: `WorkspaceId`, `DefaultTier`.

| Parameter | Use it when | Example |
|---|---|---|
| `WorkspaceId` | Always. | `"<workspace id>"` |
| `DefaultTier` | Always: the new tier. | `"Cool"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `{"defaultTier":"<tier>"}` | Done. The same value as before is accepted. |
| `arguments_invalid`, rule `enum` | Nothing sent: use `Hot`, `Cool` or `Cold`. |
