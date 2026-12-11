Lists every workspace you can access: `id`, `displayName`, `description`, `type` (`Workspace` or `Personal`), `capacityId`, `licensingInfo`. Use it to find a workspace ID by name; for one known workspace use `get_workspace`; to find items across workspaces use `search_catalog`.

The whole list comes back in one reply and can be large (76 workspaces ≈ 84 KB). Narrow it with `Roles` when you can.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"list_workspaces","arguments":{}}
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
| `value[]` | Use a record's `id` as `WorkspaceId` in the other tools. |
| `value: []` | You hold none of the `Roles` given in any workspace. |
| `isError: true` with `errorCode` | Microsoft refused: read `message` and `moreDetails`. |
