---
plane: PowerBI
spotultra_id: "271"
operation_id: Profiles_GetProfile
capability: tenant-identity/service-principal-profiles/get
method: GET
path: /v1.0/myorg/profiles/{profileId}
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 271 — Profiles_GetProfile

## Spec source

`tools/sources/authoring/tenant-identity/actions/service-principal-profiles.json` — the operation located by `"x-spotultra-spotultra-id": "271"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-identity/actions/service-principal-profiles.json` (spec record)

Limitations: Can only be called by a service principal. (`paths["/v1.0/myorg/profiles/{profileId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/profiles/get-profile

Returns the specified service principal profile. Returns the specified profile if it exists and belongs to service principal caller.
URI: `GET https://api.powerbi.com/v1.0/myorg/profiles/{profileId}`.
URI parameter: `profileId` (path, required, uuid) — the service principal profile ID.
Response 200 OK returns `ServicePrincipalProfile` with `id` (uuid) and `displayName`.
A sample `GET .../v1.0/myorg/profiles/{profileId}` returns 200 OK with a `ServicePrincipalProfile` whose `id` (uuid, always present) equals the requested `{profileId}`, alongside `displayName` (string).
