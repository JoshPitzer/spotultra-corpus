---
plane: PowerBI
spotultra_id: "80"
operation_id: Capacities_GetRefreshablesForCapacity
capability: capacities/refreshables/list
method: GET
path: /v1.0/myorg/capacities/{capacityId}/refreshables
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 80 — Capacities_GetRefreshablesForCapacity

## Spec source

`tools/sources/authoring/capacities/actions/refreshables.json` — the operation located by `"x-spotultra-spotultra-id": "80"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/capacities/actions/refreshables.json` (spec record)

"Returns a list of refreshables for the specified capacity that the user has access to." (`paths["/v1.0/myorg/capacities/{capacityId}/refreshables"]["get"].summary`)
"Power BI retains a seven-day refresh history for each dataset, up to a maximum of sixty refreshes." (`paths["/v1.0/myorg/capacities/{capacityId}/refreshables"]["get"].description`)
Required Scope: "Capacity.Read.All or Capacity.ReadWrite.All" (`paths["/v1.0/myorg/capacities/{capacityId}/refreshables"]["get"].description`)
URI parameters: `capacityId` (path, required, uuid, "The capacity ID" (`paths["/v1.0/myorg/capacities/{capacityId}/refreshables"]["get"].parameters[0].description`)); `$top` (required, "Returns only the first n results" (`paths["/v1.0/myorg/capacities/{capacityId}/refreshables"]["get"].parameters[3].description`)); `$expand`, `$filter`, `$skip` optional.

### https://learn.microsoft.com/en-us/rest/api/power-bi/capacities/get-refreshables-for-capacity

No Permissions or Limitations section is present on this page (unlike the Admin variant of this operation).
Request: `GET https://api.powerbi.com/v1.0/myorg/capacities/{capacityId}/refreshables?$top={$top}`, with optional `$expand`, `$filter`, `$skip`.
Response: 200 OK returns a `Refreshables` object whose `value` array holds `Refreshable` items, the same shape as the admin variant.

## Service behaviour — `$expand` takes the singular names

`$expand=groups` is refused with HTTP 400, message `Could not find a property named 'groups' on
type 'Microsoft.PowerBI.ServiceContracts.Api.Refreshable'.` The sibling `power-bi/76`
(`Capacities_GetRefreshables`), which returns the same `Refreshable` type, accepts
`$expand=capacity` with HTTP 200. The singular names are the ones the shared type has; the plural
ones are not.

The captured source `tools/sources/authoring/capacities/actions/refreshables.json`
describes this operation's `$expand` as "Accepts a comma-separated list of data types, which
will be expanded inline in the response. Supports `capacity` and `group`." — the identical wording it
carries for `power-bi/76` and `power-bi/81`. The Microsoft page named above lists `$expand` as an
optional parameter without enumerating its values. The plural forms appear in neither source.

For a Premium-Per-User (`PP3`) capacity the unexpanded call is answered HTTP 404, message
`Couldn't find capacity id `.

This concerns this operation's `$expand` guidance only.
