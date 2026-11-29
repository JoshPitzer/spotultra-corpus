---
plane: PowerBI
spotultra_id: "76"
operation_id: Capacities_GetRefreshables
capability: capacities/refreshables/list
method: GET
path: /v1.0/myorg/capacities/refreshables
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 76 — Capacities_GetRefreshables

## Spec source

`tools/sources/authoring/capacities/actions/refreshables.json` — the operation located by `"x-spotultra-spotultra-id": "76"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/capacities/actions/refreshables.json` (spec record)

"Returns a list of refreshables for all capacities that the user has access to." (`paths["/v1.0/myorg/capacities/refreshables"]["get"].summary`)
"Power BI retains a seven-day refresh history for each dataset, up to a maximum of sixty refreshes." (`paths["/v1.0/myorg/capacities/refreshables"]["get"].description`)
Required Scope: "Capacity.Read.All or Capacity.ReadWrite.All" (`paths["/v1.0/myorg/capacities/refreshables"]["get"].description`)
URI parameters: `$top` (required, "Returns only the first n results" (`paths["/v1.0/myorg/capacities/refreshables"]["get"].parameters[2].description`)); `$expand` ("Accepts a comma-separated list of data types, which will be expanded inline in the response. Supports `capacity` and `group`." (`paths["/v1.0/myorg/capacities/refreshables"]["get"].parameters[0].description`)); `$filter`, `$skip` optional.

### https://learn.microsoft.com/en-us/rest/api/power-bi/capacities/get-refreshables

No Permissions or Limitations section is present on this page (unlike the Admin variants of this operation).
Request: `GET https://api.powerbi.com/v1.0/myorg/capacities/refreshables?$top={$top}`, with optional `$expand`, `$filter`, `$skip`.
Response: 200 OK returns a `Refreshables` object whose `value` array holds `Refreshable` items, the same shape as the admin variants.
