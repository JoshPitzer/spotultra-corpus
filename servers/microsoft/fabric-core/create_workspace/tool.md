Creates a workspace and returns its record (`id`, `displayName`, `capacityId`, `licensingInfo`).

Writes are sent immediately: get the person's agreement first. Do not resend after an unclear reply: check with `list_workspaces` first.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"create_workspace","arguments":{"displayName":"Sales Analytics","capacityId":"<capacity id>"}}
```

## Parameters

Required: `displayName`.

| Parameter | Use it when | Example |
|---|---|---|
| `displayName` | Always. | `"Sales Analytics"` |
| `description` | A description is wanted. | `"Sales reporting"` |
| `capacityId` | The workspace should run on a Fabric capacity. | `"<capacity id>"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| The workspace record | Done. Use `id` as `WorkspaceId`. |
| `isError: true` with `errorCode` | Microsoft refused: read `message`. |
