---
plane: PowerBI
spotultra_id: "14"
operation_id: Admin_GetRefreshablesForCapacity
capability: capacities/refreshables/list
method: GET
path: /v1.0/myorg/admin/capacities/{capacityId}/refreshables
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 14 — Admin_GetRefreshablesForCapacity

## Spec source

`tools/sources/authoring/capacities/actions/refreshables.json` — the operation located by `"x-spotultra-spotultra-id": "14"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/capacities/actions/refreshables.json` (spec record)

"Returns a list of refreshables for the specified capacity that the user has access to." (`paths["/v1.0/myorg/admin/capacities/{capacityId}/refreshables"]["get"].summary`)
"Power BI retains a seven-day refresh history for each dataset, up to a maximum of sixty refreshes." (`paths["/v1.0/myorg/admin/capacities/{capacityId}/refreshables"]["get"].description`)
Permissions: "The user must be a Fabric administrator or authenticate using a service principal." (`paths["/v1.0/myorg/admin/capacities/{capacityId}/refreshables"]["get"].description`) "Delegated permissions are supported." (`paths["/v1.0/myorg/admin/capacities/{capacityId}/refreshables"]["get"].description`) "When running under service prinicipal authentication, an app must not have any admin-consent required premissions for Power BI set on it in the Azure portal." (`paths["/v1.0/myorg/admin/capacities/{capacityId}/refreshables"]["get"].description`)
Required Scope: "Tenant.Read.All or Tenant.ReadWrite.All" (`paths["/v1.0/myorg/admin/capacities/{capacityId}/refreshables"]["get"].description`) — "Relevant only when authenticating via a standard delegated admin access token. Must not be present when authentication via a service principal is used." (`paths["/v1.0/myorg/admin/capacities/{capacityId}/refreshables"]["get"].description`)
Limitations: "Maximum 200 requests per hour." (`paths["/v1.0/myorg/admin/capacities/{capacityId}/refreshables"]["get"].description`)
URI parameters: `capacityId` (path, required, uuid, "The capacity ID" (`paths["/v1.0/myorg/admin/capacities/{capacityId}/refreshables"]["get"].parameters[0].description`)); `$top` (required, "Returns only the first n results" (`paths["/v1.0/myorg/admin/capacities/{capacityId}/refreshables"]["get"].parameters[3].description`)); `$expand`, `$filter`, `$skip` optional.

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/get-refreshables-for-capacity

Request: `GET https://api.powerbi.com/v1.0/myorg/admin/capacities/{capacityId}/refreshables?$top={$top}`, with optional `$expand`, `$filter`, `$skip`.
Response: 200 OK returns a `Refreshables` object whose `value` array holds `Refreshable` items, the same shape as the tenant-wide admin list.
