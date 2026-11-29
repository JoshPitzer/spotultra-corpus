---
plane: PowerBI
spotultra_id: "270"
operation_id: Profiles_DeleteProfile
capability: tenant-identity/service-principal-profiles/delete
method: DELETE
path: /v1.0/myorg/profiles/{profileId}
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 270 — Profiles_DeleteProfile

## Commonly confused with

### PowerBI 50 — Profiles_DeleteProfileAsAdmin

This is the tenant-admin variant of the same delete, reached through a different path (`/v1.0/myorg/admin/profiles/{profileId}`). It requires the caller to be a Fabric administrator with the `Tenant.ReadWrite.All` scope, and it can delete any service principal profile in the tenant regardless of which service principal owns it, not only a profile belonging to the caller.

Choose PowerBI 50 when: the need is a Fabric administrator removing a service principal profile that may belong to any service principal in the tenant.
Choose this operation when: the need is a service principal removing one of its own profiles.

### PowerBI 268 — Profiles_GetProfiles

Lists profiles rather than removing one.

Choose PowerBI 268 when: the need is to see the caller's current profiles.
Choose this operation when: the need is to permanently remove one of the caller's own profiles.

### PowerBI 49 — Profiles_GetProfilesAsAdmin

Lists all profiles in the organization rather than removing one.

Choose PowerBI 49 when: the need is a tenant admin viewing every service principal profile in the organization.
Choose this operation when: the need is a service principal removing one of its own profiles.

### PowerBI 269 — Profiles_CreateProfile

Creates a new profile rather than removing an existing one.

Choose PowerBI 269 when: the need is to add a new profile for the calling service principal.
Choose this operation when: the need is to permanently remove an existing profile the caller owns.

### PowerBI 271 — Profiles_GetProfile

Reads this profile's properties rather than removing it.

Choose PowerBI 271 when: the need is only to view the profile's current details.
Choose this operation when: the need is to permanently remove the profile.

### PowerBI 272 — Profiles_UpdateProfile

Renames this profile rather than removing it.

Choose PowerBI 272 when: the need is to keep the profile but change its display name.
Choose this operation when: the need is to permanently remove the profile.
