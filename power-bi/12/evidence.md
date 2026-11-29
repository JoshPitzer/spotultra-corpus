---
plane: PowerBI
spotultra_id: "12"
operation_id: Admin_GetRefreshables
capability: capacities/refreshables/list
method: GET
path: /v1.0/myorg/admin/capacities/refreshables
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 12 — Admin_GetRefreshables

## Spec source

`tools/sources/authoring/capacities/actions/refreshables.json` — the operation located by `"x-spotultra-spotultra-id": "12"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/capacities/actions/refreshables.json` (spec record)

"Returns a list of refreshables for the organization within a capacity." (`paths["/v1.0/myorg/admin/capacities/refreshables"]["get"].summary`)
"Power BI retains a seven-day refresh history for each dataset, up to a maximum of sixty refreshes." (`paths["/v1.0/myorg/admin/capacities/refreshables"]["get"].description`)
Permissions: "The user must be a Fabric administrator or authenticate using a service principal." (`paths["/v1.0/myorg/admin/capacities/refreshables"]["get"].description`) "Delegated permissions are supported." (`paths["/v1.0/myorg/admin/capacities/refreshables"]["get"].description`) "When running under service prinicipal authentication, an app must not have any admin-consent required premissions for Power BI set on it in the Azure portal." (`paths["/v1.0/myorg/admin/capacities/refreshables"]["get"].description`)
Required Scope: "Tenant.Read.All or Tenant.ReadWrite.All" (`paths["/v1.0/myorg/admin/capacities/refreshables"]["get"].description`) — "Relevant only when authenticating via a standard delegated admin access token. Must not be present when authentication via a service principal is used." (`paths["/v1.0/myorg/admin/capacities/refreshables"]["get"].description`)
Limitations: "Maximum 200 requests per hour." (`paths["/v1.0/myorg/admin/capacities/refreshables"]["get"].description`)
`$top` is a required query parameter ("Returns only the first n results" (`paths["/v1.0/myorg/admin/capacities/refreshables"]["get"].parameters[2].description`)); `$skip` "Skips the first n results. Use with top to fetch results beyond the first 1000." (`paths["/v1.0/myorg/admin/capacities/refreshables"]["get"].parameters[3].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/get-refreshables

Request: `GET https://api.powerbi.com/v1.0/myorg/admin/capacities/refreshables?$top={$top}`, with optional `$expand`, `$filter`, and `$skip`.
Response: 200 OK returns a `Refreshables` object whose `value` array holds `Refreshable` items — id, name, kind, startTime, endTime, refreshCount, refreshFailures, averageDuration, medianDuration, refreshesPerDay, lastRefresh, refreshSchedule, configuredBy, and — when `$expand` is used — capacity and group.
