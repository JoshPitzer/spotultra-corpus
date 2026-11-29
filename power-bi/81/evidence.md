---
plane: PowerBI
spotultra_id: "81"
operation_id: Capacities_GetRefreshableForCapacity
capability: capacities/refreshables/get
method: GET
path: /v1.0/myorg/capacities/{capacityId}/refreshables/{refreshableId}
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 81 — Capacities_GetRefreshableForCapacity

## Spec source

`tools/sources/authoring/capacities/actions/refreshables.json` — the operation located by `"x-spotultra-spotultra-id": "81"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/capacities/actions/refreshables.json` (spec record)

"Returns the specified refreshable for the specified capacity that the user has access to." (`paths["/v1.0/myorg/capacities/{capacityId}/refreshables/{refreshableId}"]["get"].summary`)
"Power BI retains a seven-day refresh history for each dataset, up to a maximum of sixty refreshes." (`paths["/v1.0/myorg/capacities/{capacityId}/refreshables/{refreshableId}"]["get"].description`)
Required Scope: "Capacity.Read.All or Capacity.ReadWrite.All" (`paths["/v1.0/myorg/capacities/{capacityId}/refreshables/{refreshableId}"]["get"].description`)
URI parameters: `capacityId` (path, required, uuid, "The capacity ID" (`paths["/v1.0/myorg/capacities/{capacityId}/refreshables/{refreshableId}"]["get"].parameters[0].description`)); `refreshableId` (path, required, string, "The refreshable ID" (`paths["/v1.0/myorg/capacities/{capacityId}/refreshables/{refreshableId}"]["get"].parameters[1].description`)); `$expand` optional.

### https://learn.microsoft.com/en-us/rest/api/power-bi/capacities/get-refreshable-for-capacity

No Permissions or Limitations section is present on this page (unlike the Admin variant of this operation).
Request: `GET https://api.powerbi.com/v1.0/myorg/capacities/{capacityId}/refreshables/{refreshableId}`, with optional `$expand`.
Response: 200 OK returns a `Refreshables` object containing the matching `Refreshable` item.

## `$expand` takes the singular names

This operation returns the same `Refreshable` type and offers the same expansion surface as
`power-bi/80` and `power-bi/76`. The shared captured source
`tools/sources/authoring/capacities/actions/refreshables.json` describes this operation's own
`$expand` as "Accepts a comma-separated list of data types, which will be expanded inline in the
response. Supports `capacity` and `group`." — the same wording it carries for the other two ids.
On that shared type the service refuses `groups` (`power-bi/80`: HTTP 400, "Could not find a
property named 'groups' on type 'Microsoft.PowerBI.ServiceContracts.Api.Refreshable'.") and
accepts `capacity` (`power-bi/76`: HTTP 200).

The Microsoft page named above lists `$expand` as optional without enumerating its values. The
plural forms appear in neither that page nor the captured source.

This concerns this operation's `$expand` guidance only.
