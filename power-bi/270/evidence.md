---
plane: PowerBI
spotultra_id: "270"
operation_id: Profiles_DeleteProfile
capability: tenant-identity/service-principal-profiles/delete
method: DELETE
path: /v1.0/myorg/profiles/{profileId}
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 270 — Profiles_DeleteProfile

## Spec source

`tools/sources/authoring/tenant-identity/actions/service-principal-profiles.json` — the operation located by `"x-spotultra-spotultra-id": "270"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-identity/actions/service-principal-profiles.json` (spec record)

Limitations: Can only be called by a service principal. (`paths["/v1.0/myorg/profiles/{profileId}"]["delete"].description`)
No "Permissions" or "Required Scope" section is documented for this operation — only the "Can only be called by a service principal" (`paths["/v1.0/myorg/profiles/{profileId}"]["delete"].description`) limitation — unlike the admin variant, which requires the caller to be a Fabric administrator and to present the `Tenant.ReadWrite.All` scope.

Permissions: The user must be a Fabric administrator. (`paths["/v1.0/myorg/admin/profiles"]["get"].description`)
Required Scope: Tenant.ReadWrite.All. (`paths["/v1.0/myorg/admin/profiles/{profileId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/profiles/delete-profile

Deletes the specified service principal profile. Deletes the specified profile if it exists and belongs to service principal caller.
URI: `DELETE https://api.powerbi.com/v1.0/myorg/profiles/{profileId}`.
URI parameter: `profileId` (path, required, uuid) — the service principal profile ID.
Response 200 OK with no body content described.

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/profiles-delete-profile-as-admin

Deletes the specified service principal profile. (This is the tenant-admin variant, consulted here only to confirm the contrast in permissions and path with the caller-scoped operation above.)
URI: `DELETE https://api.powerbi.com/v1.0/myorg/admin/profiles/{profileId}` — note the `/admin/` segment, absent from the caller-scoped path.
