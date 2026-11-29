---
plane: PowerBI
spotultra_id: "246"
operation_id: Groups_UpdateGroupUser
capability: user-access/workspace-users/update
method: PUT
path: /v1.0/myorg/groups/{groupId}/users
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 246 — Groups_UpdateGroupUser

## Spec source

`tools/sources/authoring/user-access/actions/workspace-users.json` — the operation located by `"x-spotultra-spotultra-id": "246"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/workspace-users.json` (spec record)

Updates the specified user permissions to the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/users"]["put"].summary`)
Permissions: this API call can be called by a service principal profile. (`paths["/v1.0/myorg/groups/{groupId}/users"]["put"].description`)
Required Scope: Workspace.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/users"]["put"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/groups/update-group-user

Limitations: user permissions for workspaces take time to get updated and may not be immediately available when using API calls; use the Refresh User Permissions API call to force an update.
Interface: `PUT https://api.powerbi.com/v1.0/myorg/groups/{groupId}/users`.
Request body (`GroupUser`): required `groupUserAccessRight` (None, Member, Admin, Contributor, Viewer), required `identifier`, required `principalType` (None, User, Group, App); optional `displayName`, `emailAddress`, `graphId`, `profile`, `userType`.
Sample requests show updating the workspace access right (`groupUserAccessRight`) of a service principal by `identifier` with `principalType` App, and of a user by `emailAddress`.
Response: 200 OK with no body.
