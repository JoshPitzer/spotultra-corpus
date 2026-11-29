---
plane: PowerBI
spotultra_id: "245"
operation_id: Groups_AddGroupUser
capability: user-access/workspace-users/add
method: POST
path: /v1.0/myorg/groups/{groupId}/users
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 245 — Groups_AddGroupUser

## Spec source

`tools/sources/authoring/user-access/actions/workspace-users.json` — the operation located by `"x-spotultra-spotultra-id": "245"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/workspace-users.json` (spec record)

Grants the specified user the specified permissions to the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/users"]["post"].summary`)
Permissions: this API call can be called by a service principal profile. (`paths["/v1.0/myorg/groups/{groupId}/users"]["post"].description`)
Required Scope: Workspace.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/users"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/groups/add-group-user

Limitations: user permissions for workspaces take time to get updated and may not be immediately available when using API calls, use the Refresh User Permissions API call to force an update; each workspace is limited to a maximum of 1,000 users or groups in workspace roles (Admin, Member, Contributor, Viewer) — the number of users within a group is not limited, and the limitation covers external guests too.
Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/users`.
Request body (`GroupUser`): required `groupUserAccessRight` (None, Member, Admin, Contributor, Viewer), required `identifier`, required `principalType` (None, User, Group, App); optional `displayName`, `emailAddress`, `graphId`, `profile`, `userType`.
Sample requests show granting a workspace access right (`groupUserAccessRight`) to a service principal by `identifier` with `principalType` App, and to a user by `emailAddress`.
Response: 200 OK with no body.
