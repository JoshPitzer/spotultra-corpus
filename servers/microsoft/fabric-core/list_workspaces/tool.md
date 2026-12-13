Lists every workspace you can access: `id`, `displayName`, `description`, `type` (`Workspace` or `Personal`), `capacityId`, `licensingInfo`. Use it to list workspaces or find one by name; when a named workspace feeds a REST operation, `spotultra/api-operations` `operation_plan` resolves the name; for one known workspace use `get_workspace`; to find items across workspaces use `search_catalog`.

The whole list comes back in one reply and can be large (76 workspaces ≈ 84 KB). Narrow it with `Roles` when you can, or let `operation_plan` resolve a workspace name instead.

```json
{"server_id":"microsoft/fabric-core","tool":"list_workspaces","arguments":{}}
```

## Parameters

Required: none.

| Parameter | Use it when | Example |
|---|---|---|
| `Roles` | Only workspaces where you hold one of these roles. | `"Admin,Member"` |
| `ContinuationToken` | An earlier reply gave `continuationToken`. | `"<continuationToken>"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `value[]` | Each record's `id` is a `WorkspaceId`. |
| `value: []` | You hold none of the `Roles` given in any workspace. |
| `isError: true` with `errorCode` | Microsoft refused: read `message` and `moreDetails`. |
