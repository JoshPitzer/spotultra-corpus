---
plane: PowerBI
spotultra_id: "16"
operation_id: Capacities_GetCapacityUsersAsAdmin
capability: user-access/artifact-users/capacity
method: GET
path: /v1.0/myorg/admin/capacities/{capacityId}/users
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 16 — Capacities_GetCapacityUsersAsAdmin

## Spec source

`tools/sources/authoring/user-access/actions/artifact-users.json` — the operation located by `"x-spotultra-spotultra-id": "16"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/artifact-users.json` (spec record)

Permissions: the user must be a Fabric administrator. Delegated permissions are supported. (`paths["/v1.0/myorg/admin/capacities/{capacityId}/users"]["get"].description`)
Required Scope: Tenant.Read.All or Tenant.ReadWrite.All. Relevant only when authenticating via a standard delegated admin access token; must not be present when authentication via a service principal is used. (`paths["/v1.0/myorg/admin/capacities/{capacityId}/users"]["get"].description`)
Limitations: maximum 200 requests per hour. (`paths["/v1.0/myorg/admin/capacities/{capacityId}/users"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/capacities-get-capacity-users-as-admin

Returns a list of users that have access to the specified workspace (the capacity).
When running under service principal authentication, an app must not have any admin-consent required permissions for Power BI set on it in the Azure portal.
Interface: `GET https://api.powerbi.com/v1.0/myorg/admin/capacities/{capacityId}/users`.
URI parameter: `capacityId` (path, required, string, uuid) — the capacity ID.
Response `CapacityUsers` (OData wrapper) contains `@odata.context` and `value` (array of `CapacityUser`).
`CapacityUser` fields: `capacityUserAccessRight`, `displayName`, `emailAddress`, `graphId` (identifier of the principal in Microsoft Graph, only available for admin APIs), `identifier`, `principalType`, `profile`, `userType`.
`capacityUserAccessRight` enum: None (user doesn't have access to the capacity), Assign (user has contributor rights and can assign workspaces to the capacity), Admin (user has administrator rights on the capacity).
`PrincipalType` enum: None (no principal type, used for whole organization level access), User, Group, App.

## Response schema correction

The source record `definitions.CapacityUserPrincipal` preserves required principal identity while marking `emailAddress`, `userType`, and `profile` nullable. This capacity-specific schema reflects independently observed successful capacity-user responses; other artifact-user operations retain their existing schema.
