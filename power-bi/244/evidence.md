---
plane: PowerBI
spotultra_id: "244"
operation_id: Groups_GetGroupUsers
capability: user-access/workspace-users/list
method: GET
path: /v1.0/myorg/groups/{groupId}/users
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 244 — Groups_GetGroupUsers

## Spec source

`tools/sources/authoring/user-access/actions/workspace-users.json` — the operation located by `"x-spotultra-spotultra-id": "244"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/workspace-users.json` (spec record)

Returns a list of users that have access to the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/users"]["get"].summary`)
Permissions: this API call can be called by a service principal profile. (`paths["/v1.0/myorg/groups/{groupId}/users"]["get"].description`)
Required Scope: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/users"]["get"].description`)
Limitations: user permissions for workspaces take time to get updated and may not be immediately available when using API calls; to refresh user permissions, use the Refresh User Permissions API call. (`paths["/v1.0/myorg/groups/{groupId}/users"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/groups/get-group-users

Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/users`, with optional parameters `$top` (returns only the first n results) and `$skip` (skips the first n results).
Response `GroupUsers` object (the OData response wrapper) contains `@odata.context` and `value` (array of `GroupUser`).
`GroupUser` fields: `displayName`, `emailAddress`, `identifier`, `graphId` (only available for admin APIs), `userType`, `groupUserAccessRight` (None, Member, Admin, Contributor, Viewer), `principalType` (None, User, Group, App), `profile` (service principal profile, only relevant for Power BI Embedded multi-tenancy).
The sample response's `value` array mixes entries of different `principalType`, each carrying its always-present `groupUserAccessRight`, `identifier` and `principalType` strings.
