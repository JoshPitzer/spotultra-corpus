---
plane: PowerBI
spotultra_id: "49"
operation_id: Profiles_GetProfilesAsAdmin
capability: tenant-identity/service-principal-profiles/list
method: GET
path: /v1.0/myorg/admin/profiles
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 49 — Profiles_GetProfilesAsAdmin

## Commonly confused with

### PowerBI 268 — Profiles_GetProfiles

Returns only the profiles belonging to the calling service principal, not the whole organization's profiles, and can only be called by a service principal — no administrator role or tenant-wide scope applies to it.

Choose PowerBI 268 when: the need is a service principal viewing only the profiles it owns itself.
Choose this operation when: the need is a tenant admin viewing every service principal profile in the organization, regardless of owner.

### PowerBI 269 — Profiles_CreateProfile

Creates a new profile for the calling service principal rather than listing all profiles in the organization.

Choose PowerBI 269 when: the need is to add a new profile under the calling service principal.
Choose this operation when: the need is a tenant admin listing every profile that already exists in the organization.

### PowerBI 271 — Profiles_GetProfile

Retrieves one specific profile by ID, scoped to the calling service principal, rather than listing all profiles tenant-wide.

Choose PowerBI 271 when: the profile's ID is already known and the caller owns it.
Choose this operation when: the need is a tenant-wide listing of profiles, optionally filtered, rather than a single lookup by the owning caller.

### PowerBI 272 — Profiles_UpdateProfile

Renames one specific profile rather than listing all profiles tenant-wide.

Choose PowerBI 272 when: the need is to change the display name of a profile.
Choose this operation when: the need is a tenant admin listing every profile in the organization.

### PowerBI 270 — Profiles_DeleteProfile

Removes one specific profile belonging to the caller rather than listing all profiles tenant-wide.

Choose PowerBI 270 when: the need is to permanently remove a profile the caller owns.
Choose this operation when: the need is a tenant admin listing every profile in the organization.

### PowerBI 50 — Profiles_DeleteProfileAsAdmin

Removes one specific profile as a tenant-admin action rather than listing profiles.

Choose PowerBI 50 when: the need is a Fabric administrator removing a specific service principal profile.
Choose this operation when: the need is a tenant admin listing every service principal profile in the organization.
