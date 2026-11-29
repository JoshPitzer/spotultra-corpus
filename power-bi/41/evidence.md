---
plane: PowerBI
spotultra_id: "41"
operation_id: Groups_DeleteUserAsAdmin
capability: user-access/workspace-users/admin-remove
method: DELETE
path: /v1.0/myorg/admin/groups/{groupId}/users/{user}
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 41 — Groups_DeleteUserAsAdmin

## Spec source

`tools/sources/authoring/user-access/actions/workspace-users.json` — the operation located by `"x-spotultra-spotultra-id": "41"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/workspace-users.json` (spec record)

Permissions: the user must be a Fabric administrator. (`paths["/v1.0/myorg/admin/groups/{groupId}/users/{user}"]["delete"].description`)
Required Scope: Tenant.ReadWrite.All. (`paths["/v1.0/myorg/admin/groups/{groupId}/users/{user}"]["delete"].description`)
Limitations: maximum 200 requests per hour. (`paths["/v1.0/myorg/admin/groups/{groupId}/users/{user}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/groups-delete-user-as-admin

Removes user permissions from the specified workspace. This API call supports removing a user, security group, M365 group and service principal. Use email address or UPN for user, group object Id for group, and app object Id for service principal to delete.
Interface: `DELETE https://api.powerbi.com/v1.0/myorg/admin/groups/{groupId}/users/{user}`, with optional query parameters `profileId` (the service principal profile ID to delete) and `isGroup` (whether the given user is a group; required when the user to delete is a group).
URI parameters: `groupId` (path, required, the workspace ID); `user` (path, required, the UPN of the user, group object Id, or app object Id to delete).
Sample requests are `DELETE /v1.0/myorg/admin/groups/{groupId}/users/{user}` against any workspace, with `{user}` holding a UPN or email address, a group object ID or an app object ID, and the optional boolean `isGroup` query parameter set when the principal is a group.
Response: 200 OK with no body.
