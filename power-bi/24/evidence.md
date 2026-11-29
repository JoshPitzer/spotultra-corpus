---
plane: PowerBI
spotultra_id: "24"
operation_id: Dataflows_GetDataflowUsersAsAdmin
capability: user-access/artifact-users/dataflow
method: GET
path: /v1.0/myorg/admin/dataflows/{dataflowId}/users
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 24 — Dataflows_GetDataflowUsersAsAdmin

## Spec source

`tools/sources/authoring/user-access/actions/artifact-users.json` — the operation located by `"x-spotultra-spotultra-id": "24"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/artifact-users.json` (spec record)

Returns a list of users that have access to the specified dataflow. (`paths["/v1.0/myorg/admin/dataflows/{dataflowId}/users"]["get"].summary`)
Permissions: the user must be a Fabric administrator or authenticate using a service principal. Delegated permissions are supported. (`paths["/v1.0/myorg/admin/dataflows/{dataflowId}/users"]["get"].description`)
Required Scope: Tenant.Read.All or Tenant.ReadWrite.All. Relevant only when authenticating via a standard delegated admin access token; must not be present when authentication via a service principal is used. (`paths["/v1.0/myorg/admin/dataflows/{dataflowId}/users"]["get"].description`)
Limitations: maximum 200 requests per hour. (`paths["/v1.0/myorg/admin/dataflows/{dataflowId}/users"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/dataflows-get-dataflow-users-as-admin

When running under service principal authentication, an app must not have any admin-consent required permissions for Power BI set on it in the Azure portal.
Interface: `GET https://api.powerbi.com/v1.0/myorg/admin/dataflows/{dataflowId}/users`.
URI parameter: `dataflowId` (path, required, string, uuid) — the dataflow ID.
Response `DataflowUsers` (OData wrapper) contains `@odata.context` and `value` (array of `DataflowUser`).
`DataflowUser` fields: `DataflowUserAccessRight`, `displayName`, `emailAddress`, `graphId` (identifier of the principal in Microsoft Graph, only available for admin APIs), `identifier`, `principalType`, `profile`, `userType`.
`DataflowUserAccessRight` enum: None (removes permission to content in dataflow), Read, ReadWrite, ReadReshare, Owner (grants Read, Write and Reshare access to content in dataflow).
`PrincipalType` enum: None (no principal type, used for whole organization level access), User, Group, App.
The sample response shows `value` user entries carrying the access right (spelled `dataflowUserAccessRight` there; the contract member is `DataflowUserAccessRight`, an optional string enum) and `principalType`, a string enum the contract marks as always present.
