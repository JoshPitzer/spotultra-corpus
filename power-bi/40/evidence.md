---
plane: PowerBI
spotultra_id: "40"
operation_id: Groups_AddUserAsAdmin
capability: user-access/workspace-users/admin-add
method: POST
path: /v1.0/myorg/admin/groups/{groupId}/users
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 40 — Groups_AddUserAsAdmin

## Spec source

`tools/sources/authoring/user-access/actions/workspace-users.json` — the operation located by `"x-spotultra-spotultra-id": "40"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/workspace-users.json` (spec record)

Permissions: the user must be a Fabric administrator. (`paths["/v1.0/myorg/admin/groups/{groupId}/users"]["post"].description`)
Required Scope: Tenant.ReadWrite.All. (`paths["/v1.0/myorg/admin/groups/{groupId}/users"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/groups-add-user-as-admin

Grants user permissions to the specified workspace. This API call only supports adding a user, security group, M365 group and service principal.
Limitations: maximum 200 requests per hour; each workspace is limited to a maximum of 1,000 users or groups in workspace roles (Admin, Member, Contributor, Viewer) — the number of users within a group is not limited, and the limitation also covers external guests.
Interface: `POST https://api.powerbi.com/v1.0/myorg/admin/groups/{groupId}/users`.
Request body (`GroupUser`): required `groupUserAccessRight`, required `identifier`, required `principalType`; optional `displayName`, `emailAddress`, `graphId`, `profile`, `userType`.
Sample requests target any workspace's `{groupId}` with a body that sets `groupUserAccessRight` (contract string enum: Admin, Contributor, Member, None, Viewer) and names the principal through `identifier` and `principalType` (contract string enum: App, Group, None, User), all three required by the contract; a sample names a user through the optional `emailAddress` member.
Response: 200 OK with no body.
