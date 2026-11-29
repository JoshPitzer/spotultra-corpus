---
plane: PowerBI
spotultra_id: "9"
operation_id: Admin_GetCapacitiesAsAdmin
capability: capacities/capacities/list-as-admin
method: GET
path: /v1.0/myorg/admin/capacities
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 9 — Admin_GetCapacitiesAsAdmin

## Spec source

`tools/sources/authoring/capacities/actions/capacities.json` — the operation located by `"x-spotultra-spotultra-id": "9"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/capacities/actions/capacities.json` (spec record)

"Returns a list of capacities for the organization." (`paths["/v1.0/myorg/admin/capacities"]["get"].summary`)
Permissions: "The user must be a Fabric administrator or authenticate using a service principal." (`paths["/v1.0/myorg/admin/capacities"]["get"].description`) "Delegated permissions are supported." (`paths["/v1.0/myorg/admin/capacities"]["get"].description`) "When running under service prinicipal authentication, an app **must not** have any admin-consent required premissions for Power BI set on it in the Azure portal." (`paths["/v1.0/myorg/admin/capacities"]["get"].description`)
Required Scope: "Tenant.Read.All or Tenant.ReadWrite.All" (`paths["/v1.0/myorg/admin/capacities"]["get"].description`) — "Relevant only when authenticating via a standard delegated admin access token. Must not be present when authentication via a service principal is used." (`paths["/v1.0/myorg/admin/capacities"]["get"].description`)
Limitations: "Maximum 200 requests per hour." (`paths["/v1.0/myorg/admin/capacities"]["get"].description`)
Interface: `GET https://api.powerbi.com/v1.0/myorg/admin/capacities`, with optional `$expand` query parameter ("Expands related entities inline" (`paths["/v1.0/myorg/admin/capacities"]["get"].parameters[0].description`)).

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/get-capacities-as-admin

Example response shows each capacity including `tenantKeyId`, and with `$expand=tenantKey`, the full `tenantKey` object inline.
Response 200 returns a `Capacities` object with a `value` array of `Capacity` items, each with `id`, `displayName`, `admins`, `sku`, `state`, `region`, `capacityUserAccessRight`, `tenantKeyId`, and `tenantKey` (an object with the key's `id`, `name`, `keyVaultKeyIdentifier`, `isDefault`, `createdAt` and `updatedAt`, populated only on admin routes).
