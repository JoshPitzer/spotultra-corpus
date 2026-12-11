Grants a user, group or service principal a role in a workspace; returns the new assignment (`id`, `principal.id`, `principal.type`, `role`). To change an existing assignment use `update_workspace_role`.

It grants access immediately: get the person's explicit agreement, naming the principal and role, first.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"add_workspace_role","arguments":{"WorkspaceId":"<workspace id>","Details":{"principal":{"id":"<principal id>","type":"User"},"role":"Viewer"}}}
```

## Parameters

Required: `WorkspaceId`, `Details`.

| Parameter | Use it when | Example |
|---|---|---|
| `WorkspaceId` | Always. | `"<workspace id>"` |
| `Details` | Always: who and which role. | `{"principal":{"id":"<principal id>","type":"Group"},"role":"Contributor"}` |

## Reply → next call

| Reply shows | Do |
|---|---|
| The assignment record | Granted. Its `id` (equal to `principal.id`) is the `RoleAssignmentId`. |
| `error.code: arguments_invalid` | Nothing was sent: fix the field `violations[].path` names. |
| `isError: true` with `errorCode` | Nothing was granted: read `message`. |
