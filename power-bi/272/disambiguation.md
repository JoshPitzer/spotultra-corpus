---
plane: PowerBI
spotultra_id: "272"
operation_id: Profiles_UpdateProfile
capability: tenant-identity/service-principal-profiles/update
method: PUT
path: /v1.0/myorg/profiles/{profileId}
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 272 — Profiles_UpdateProfile

## Commonly confused with

### PowerBI 268 — Profiles_GetProfiles

Lists all of the caller's profiles rather than renaming one.

Choose PowerBI 268 when: the need is to see the caller's current profiles.
Choose this operation when: the need is to change the display name of one existing profile.

### PowerBI 49 — Profiles_GetProfilesAsAdmin

Lists all profiles in the organization as a tenant-admin action rather than renaming one.

Choose PowerBI 49 when: the need is a tenant admin viewing every service principal profile in the organization.
Choose this operation when: the need is the calling service principal renaming one of its own profiles.

### PowerBI 269 — Profiles_CreateProfile

Creates a new profile rather than renaming an existing one.

Choose PowerBI 269 when: the profile doesn't exist yet and needs to be created.
Choose this operation when: the profile already exists and only its display name needs to change.

### PowerBI 271 — Profiles_GetProfile

Reads this profile's current name rather than changing it.

Choose PowerBI 271 when: the need is only to view the profile's current details.
Choose this operation when: the need is to change the profile's display name.

### PowerBI 270 — Profiles_DeleteProfile

Removes this profile entirely rather than renaming it.

Choose PowerBI 270 when: the need is to permanently remove the profile.
Choose this operation when: the need is to keep the profile but change its display name.

### PowerBI 50 — Profiles_DeleteProfileAsAdmin

Removes this profile as a tenant-admin action rather than renaming it.

Choose PowerBI 50 when: the need is a Fabric administrator removing a specific service principal profile.
Choose this operation when: the need is the calling service principal renaming one of its own profiles.
