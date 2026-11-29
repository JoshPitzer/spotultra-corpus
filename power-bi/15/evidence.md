---
plane: PowerBI
spotultra_id: "15"
operation_id: Admin_GetRefreshableForCapacity
capability: capacities/refreshables/get
method: GET
path: /v1.0/myorg/admin/capacities/{capacityId}/refreshables/{refreshableId}
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 15 — Admin_GetRefreshableForCapacity

## Spec source

`tools/sources/authoring/capacities/actions/refreshables.json` — the operation located by `"x-spotultra-spotultra-id": "15"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/capacities/actions/refreshables.json` (spec record)

"Returns the specified refreshable for the specified capacity that the user has access to." (`paths["/v1.0/myorg/admin/capacities/{capacityId}/refreshables/{refreshableId}"]["get"].summary`)
"Power BI retains a seven-day refresh history for each dataset, up to a maximum of sixty refreshes." (`paths["/v1.0/myorg/admin/capacities/{capacityId}/refreshables/{refreshableId}"]["get"].description`)
Permissions: "The user must be a Fabric administrator or authenticate using a service principal." (`paths["/v1.0/myorg/admin/capacities/{capacityId}/refreshables/{refreshableId}"]["get"].description`) "Delegated permissions are supported." (`paths["/v1.0/myorg/admin/capacities/{capacityId}/refreshables/{refreshableId}"]["get"].description`) "When running under service prinicipal authentication, an app must not have any admin-consent required premissions for Power BI set on it in the Azure portal." (`paths["/v1.0/myorg/admin/capacities/{capacityId}/refreshables/{refreshableId}"]["get"].description`)
Required Scope: "Tenant.Read.All or Tenant.ReadWrite.All" (`paths["/v1.0/myorg/admin/capacities/{capacityId}/refreshables/{refreshableId}"]["get"].description`) — "Relevant only when authenticating via a standard delegated admin access token. Must not be present when authentication via a service principal is used." (`paths["/v1.0/myorg/admin/capacities/{capacityId}/refreshables/{refreshableId}"]["get"].description`)
Limitations: "Maximum 200 requests per hour." (`paths["/v1.0/myorg/admin/capacities/{capacityId}/refreshables/{refreshableId}"]["get"].description`)
URI parameters: `capacityId` (path, required, uuid, "The capacity ID" (`paths["/v1.0/myorg/admin/capacities/{capacityId}/refreshables/{refreshableId}"]["get"].parameters[0].description`)); `refreshableId` (path, required, string, "The refreshable ID" (`paths["/v1.0/myorg/admin/capacities/{capacityId}/refreshables/{refreshableId}"]["get"].parameters[1].description`)); `$expand` optional.

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/get-refreshable-for-capacity

Request: `GET https://api.powerbi.com/v1.0/myorg/admin/capacities/{capacityId}/refreshables/{refreshableId}`, with optional `$expand`.
Response: 200 OK returns a `Refreshables` object containing the matching `Refreshable` item.

## Response contract — the single-entity root

Two authorities disagree about this operation's 200 body. Both are recorded; neither is erased.

- **Microsoft Learn** documents the 200 as `Refreshables` and wraps the single refreshable in a
  `value` array in both of its samples, with no `@odata.context`
  (https://learn.microsoft.com/en-us/rest/api/power-bi/admin/get-refreshable-for-capacity,
  retrieved 2026-08-26T23:05Z).
- **The service** answers HTTP 200 with the single refreshable at the root, an `@odata.context`
  ending in `.../$metadata#refreshables/$entity`, and no `value` array.

The contract follows the service's shape. The refreshable's members are declared directly at
`response:`, `@odata.context` stays at the response root, and the variant declares no `value`
member, no collection and no pagination. Request slots, the singular `$expand` guidance, method,
path, identity, lifecycle, enums and every leaf type are as captured.

**This holds for this exact by-capacity/by-refreshable operation only.** It makes no claim about
`Admin_GetRefreshables` or `Admin_GetRefreshablesForCapacity`, which return the `value` wrapper,
and it does not resolve the documentation conflict — it records it.
