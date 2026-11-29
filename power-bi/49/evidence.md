---
plane: PowerBI
spotultra_id: "49"
operation_id: Profiles_GetProfilesAsAdmin
capability: tenant-identity/service-principal-profiles/list
method: GET
path: /v1.0/myorg/admin/profiles
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 49 — Profiles_GetProfilesAsAdmin

## Spec source

`tools/sources/authoring/tenant-identity/actions/service-principal-profiles.json` — the operation located by `"x-spotultra-spotultra-id": "49"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-identity/actions/service-principal-profiles.json` (spec record)

Returns a list of service principal profiles for the organization. (`paths["/v1.0/myorg/admin/profiles"]["get"].summary`)
Permissions: The user must be a Fabric administrator or authenticate using a service principal. (`paths["/v1.0/myorg/admin/profiles"]["get"].description`)
Required Scope: Tenant.Read.All or Tenant.ReadWrite.All. (`paths["/v1.0/myorg/admin/profiles"]["get"].description`)
Limitations: Maximum 200 requests per hour. (`paths["/v1.0/myorg/admin/profiles"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/profiles-get-profiles-as-admin

URI: `GET https://api.powerbi.com/v1.0/myorg/admin/profiles`, with optional parameters `$filter`, `$top`, `$skip`.
`$filter` — filters results using `id`, `displayName`, or `servicePrincipalId`, supporting only the `eq` operator. `$top` — returns only the first n results, in the range 1-5000. `$skip` — skips the first n results, used with `$top` to fetch beyond the first 5000.
Response 200 OK returns `AdminServicePrincipalProfiles`, an OData wrapper with a `value` array of `AdminServicePrincipalProfile` entries, each with `id` (uuid), `displayName`, and `servicePrincipalId` (uuid) — the owning service principal's ID.
Sample responses show profiles filtered by `id` and by `servicePrincipalId`, each including the `servicePrincipalId` field identifying which service principal owns the profile — a field not present on the non-admin `ServicePrincipalProfile` returned by the caller-scoped listing operation.
