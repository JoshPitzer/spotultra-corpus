---
plane: PowerBI
spotultra_id: "271"
operation_id: Profiles_GetProfile
capability: tenant-identity/service-principal-profiles/get
method: GET
path: /v1.0/myorg/profiles/{profileId}
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 271 — Profiles_GetProfile

## Commonly confused with

### PowerBI 268 — Profiles_GetProfiles

Lists all of the caller's profiles rather than retrieving one specific profile by ID.

Choose PowerBI 268 when: the full set of the caller's profiles needs to be enumerated or searched by display name.
Choose this operation when: the profile's ID is already known and only that one profile's details are needed.

### PowerBI 49 — Profiles_GetProfilesAsAdmin

Lists all profiles in the organization as a tenant-admin action rather than retrieving one profile by ID.

Choose PowerBI 49 when: the need is a tenant admin viewing every service principal profile in the organization.
Choose this operation when: the need is the calling service principal reading one of its own profiles by ID.

### PowerBI 269 — Profiles_CreateProfile

Creates a new profile rather than retrieving an existing one.

Choose PowerBI 269 when: the profile doesn't exist yet and needs to be created.
Choose this operation when: the profile already exists and only its current details need to be read.

### PowerBI 272 — Profiles_UpdateProfile

Renames this profile rather than just reading it.

Choose PowerBI 272 when: the need is to change the profile's display name.
Choose this operation when: the need is only to read the profile's current details, not change them.

### PowerBI 270 — Profiles_DeleteProfile

Removes this profile rather than reading it.

Choose PowerBI 270 when: the need is to permanently remove the profile.
Choose this operation when: the need is only to read the profile's current details.

### PowerBI 50 — Profiles_DeleteProfileAsAdmin

Removes this profile as a tenant-admin action rather than reading it.

Choose PowerBI 50 when: the need is a Fabric administrator removing a specific service principal profile.
Choose this operation when: the need is the calling service principal reading one of its own profiles.
