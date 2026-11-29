---
plane: PowerBI
spotultra_id: "39"
operation_id: Groups_GetGroupUsersAsAdmin
capability: user-access/workspace-users/admin-list
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/users
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 39 — Groups_GetGroupUsersAsAdmin

## Spec source

`tools/sources/authoring/user-access/actions/workspace-users.json` — the operation located by `"x-spotultra-spotultra-id": "39"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/workspace-users.json` (spec record)

Returns a list of users that have access to the specified workspace. (`paths["/v1.0/myorg/admin/groups/{groupId}/users"]["get"].summary`)
Limitations: maximum 200 requests per hour. (`paths["/v1.0/myorg/admin/groups/{groupId}/users"]["get"].description`)
Response `GroupUsers` object contains `@odata.context` and `value` (array of `GroupUser`). Sample response includes a `graphId` field on each returned user, noted elsewhere as "only available for admin APIs." (`definitions["User"].properties.graphId.description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/groups-get-group-users-as-admin

Permissions: the user must be a Fabric administrator or authenticate using a service principal; delegated permissions are supported. When running under service principal authentication, an app must not have any admin-consent required permissions for Power BI set on it in the Azure portal.
Required Scope: Tenant.Read.All or Tenant.ReadWrite.All — relevant only when authenticating via a standard delegated admin access token, and must not be present when authentication via a service principal is used.
Interface: `GET https://api.powerbi.com/v1.0/myorg/admin/groups/{groupId}/users`.
`GroupUser` fields: `displayName`, `emailAddress`, `identifier`, `graphId`, `userType`, `groupUserAccessRight` (None, Member, Admin, Contributor, Viewer), `principalType` (None, User, Group, App), `profile`.
