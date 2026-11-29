---
plane: PowerBI
spotultra_id: "50"
operation_id: Profiles_DeleteProfileAsAdmin
capability: tenant-identity/service-principal-profiles/delete
method: DELETE
path: /v1.0/myorg/admin/profiles/{profileId}
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 50 — Profiles_DeleteProfileAsAdmin

## Spec source

`tools/sources/authoring/tenant-identity/actions/service-principal-profiles.json` — the operation located by `"x-spotultra-spotultra-id": "50"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-identity/actions/service-principal-profiles.json` (spec record)

Deletes the specified service principal profile. (`paths["/v1.0/myorg/admin/profiles/{profileId}"]["delete"].summary`)
Permissions: The user must be a Fabric administrator. (`paths["/v1.0/myorg/admin/profiles/{profileId}"]["delete"].description`)
Required Scope: Tenant.ReadWrite.All. (`paths["/v1.0/myorg/admin/profiles/{profileId}"]["delete"].description`)
Limitations: Maximum 200 requests per hour. (`paths["/v1.0/myorg/admin/profiles/{profileId}"]["delete"].description`)
Note the permissions text names only "a Fabric administrator" (`paths["/v1.0/myorg/admin/profiles/{profileId}"]["delete"].description`) for this admin delete, with no "or authenticate using a service principal" (`paths["/v1.0/myorg/admin/profiles"]["get"].description`) alternative, unlike the admin list operation (`Profiles_GetProfilesAsAdmin`), which permits either.

Limitations: Can only be called by a service principal. (`paths["/v1.0/myorg/profiles"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/profiles-delete-profile-as-admin

URI: `DELETE https://api.powerbi.com/v1.0/myorg/admin/profiles/{profileId}`.
URI parameter: `profileId` (path, required, uuid) — the service principal profile ID.
Response 200 OK with no body content described.

### https://learn.microsoft.com/en-us/rest/api/power-bi/profiles/delete-profile

Deletes the specified profile if it exists and belongs to service principal caller. (This is the caller-scoped variant, consulted here only to confirm the contrast in permissions and path with the admin operation above.)
URI: `DELETE https://api.powerbi.com/v1.0/myorg/profiles/{profileId}` — note the absence of the `/admin/` segment present in the admin operation's path.
