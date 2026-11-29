---
plane: PowerBI
spotultra_id: "269"
operation_id: Profiles_CreateProfile
capability: tenant-identity/service-principal-profiles/create
method: POST
path: /v1.0/myorg/profiles
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 269 — Profiles_CreateProfile

## Commonly confused with

### PowerBI 268 — Profiles_GetProfiles

Lists existing profiles belonging to the caller rather than creating a new one.

Choose PowerBI 268 when: the need is to see the profiles the calling service principal already has.
Choose this operation when: the need is to add a brand-new profile for the calling service principal.

### PowerBI 49 — Profiles_GetProfilesAsAdmin

Lists all profiles in the organization as a tenant-admin action rather than creating a new one.

Choose PowerBI 49 when: the need is a tenant admin viewing every service principal profile in the organization.
Choose this operation when: the need is to create a new profile for the calling service principal.

### PowerBI 271 — Profiles_GetProfile

Retrieves an existing profile by ID rather than creating a new one.

Choose PowerBI 271 when: the profile already exists and only its details need to be read.
Choose this operation when: the profile doesn't exist yet and needs to be created.

### PowerBI 272 — Profiles_UpdateProfile

Renames an existing profile rather than creating a new one.

Choose PowerBI 272 when: the need is to change the display name of a profile that already exists.
Choose this operation when: the need is to bring a new profile into existence.

### PowerBI 270 — Profiles_DeleteProfile

Removes an existing profile rather than creating a new one.

Choose PowerBI 270 when: the need is to permanently remove one of the caller's own profiles.
Choose this operation when: the need is to add a new profile, not remove one.

### PowerBI 50 — Profiles_DeleteProfileAsAdmin

Removes an existing profile as a tenant-admin action rather than creating a new one.

Choose PowerBI 50 when: the need is a Fabric administrator removing any service principal profile in the tenant.
Choose this operation when: the need is to create a new profile for the calling service principal.
