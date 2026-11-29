---
plane: PowerBI
spotultra_id: "50"
operation_id: Profiles_DeleteProfileAsAdmin
capability: tenant-identity/service-principal-profiles/delete
method: DELETE
path: /v1.0/myorg/admin/profiles/{profileId}
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 50 — Profiles_DeleteProfileAsAdmin

## Commonly confused with

### PowerBI 270 — Profiles_DeleteProfile

This is the caller-scoped variant of the same delete, reached through a different path (`/v1.0/myorg/profiles/{profileId}`, without the `/admin/` segment). It can only be called by a service principal, and only against a profile that service principal itself owns — it has no path to deleting a profile owned by a different service principal.

Choose PowerBI 270 when: the need is a service principal removing one of its own profiles.
Choose this operation when: the need is a Fabric administrator removing a service principal profile that may belong to any service principal in the tenant.

### PowerBI 268 — Profiles_GetProfiles

Lists the caller's own profiles rather than removing one as an admin.

Choose PowerBI 268 when: the need is a service principal viewing its own profiles.
Choose this operation when: the need is a tenant admin removing a specific profile from the organization.

### PowerBI 49 — Profiles_GetProfilesAsAdmin

Lists all profiles in the organization as an admin action rather than removing one.

Choose PowerBI 49 when: the need is a tenant admin viewing every service principal profile in the organization.
Choose this operation when: the need is a tenant admin removing a specific profile.

### PowerBI 269 — Profiles_CreateProfile

Creates a new profile rather than removing an existing one as an admin.

Choose PowerBI 269 when: the need is to add a new profile for the calling service principal.
Choose this operation when: the need is a tenant admin permanently removing an existing profile.

### PowerBI 271 — Profiles_GetProfile

Reads a profile's properties, scoped to the caller, rather than removing one as an admin.

Choose PowerBI 271 when: the need is a service principal reading one of its own profiles.
Choose this operation when: the need is a tenant admin removing a profile that may belong to any service principal.

### PowerBI 272 — Profiles_UpdateProfile

Renames a profile, scoped to the caller, rather than removing one as an admin.

Choose PowerBI 272 when: the need is a service principal renaming one of its own profiles.
Choose this operation when: the need is a tenant admin permanently removing a profile.
