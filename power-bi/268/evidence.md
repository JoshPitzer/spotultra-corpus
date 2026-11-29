---
plane: PowerBI
spotultra_id: "268"
operation_id: Profiles_GetProfiles
capability: tenant-identity/service-principal-profiles/list
method: GET
path: /v1.0/myorg/profiles
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 268 — Profiles_GetProfiles

## Spec source

`tools/sources/authoring/tenant-identity/actions/service-principal-profiles.json` — the operation located by `"x-spotultra-spotultra-id": "268"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-identity/actions/service-principal-profiles.json` (spec record)

Limitations: Can only be called by a service principal. (`paths["/v1.0/myorg/profiles"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/profiles/get-profiles

Returns a list of service principal profiles. Returns a list of profiles that belongs to service principal caller.
URI: `GET https://api.powerbi.com/v1.0/myorg/profiles`, with optional parameters `$top`, `$skip`, `$filter`.
`$filter` — get a profile by DisplayName. `$skip` — skips the first n results. `$top` — returns only the first n results.
Response 200 OK returns `ServicePrincipalProfiles`, an OData wrapper with a `value` array of `ServicePrincipalProfile` entries, each with `id` (uuid) and `displayName`.
The sample response's `value` entries carry only `id` (uuid, always present) and `displayName` (string) — no `servicePrincipalId` field, and no tenant-wide admin permissions or scope section is documented for this operation, unlike the admin variant.
