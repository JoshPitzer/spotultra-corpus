---
plane: PowerBI
spotultra_id: "268"
operation_id: Profiles_GetProfiles
capability: tenant-identity/service-principal-profiles/list
method: GET
path: /v1.0/myorg/profiles
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 268 — Profiles_GetProfiles

## Commonly confused with

### PowerBI 49 — Profiles_GetProfilesAsAdmin

Returns service principal profiles for the entire organization rather than only the calling service principal's own profiles, and requires the caller to be a Fabric administrator (or a service principal) with the `Tenant.Read.All` or `Tenant.ReadWrite.All` scope.

Choose PowerBI 49 when: the need is a tenant admin listing every service principal profile in the organization, regardless of which service principal owns it.
Choose this operation when: the need is a service principal listing only the profiles it owns itself.

### PowerBI 269 — Profiles_CreateProfile

Creates a new service principal profile rather than listing existing ones.

Choose PowerBI 269 when: the need is to add a new profile for the calling service principal.
Choose this operation when: the need is to see the profiles that already exist for the calling service principal.

### PowerBI 271 — Profiles_GetProfile

Retrieves one specific profile by its ID rather than listing all of the caller's profiles.

Choose PowerBI 271 when: the profile's ID is already known and only that one profile's details are needed.
Choose this operation when: the full set of the caller's profiles needs to be enumerated or searched by display name.

### PowerBI 272 — Profiles_UpdateProfile

Renames one specific profile rather than listing them.

Choose PowerBI 272 when: the need is to change the display name of an existing profile.
Choose this operation when: the need is to see the caller's current profiles, not change any of them.

### PowerBI 270 — Profiles_DeleteProfile

Removes one specific profile belonging to the caller rather than listing them.

Choose PowerBI 270 when: the need is to permanently remove one of the caller's own profiles.
Choose this operation when: the need is to view the caller's current profiles, not remove one.

### PowerBI 50 — Profiles_DeleteProfileAsAdmin

Removes one specific profile as a tenant-admin action rather than listing profiles.

Choose PowerBI 50 when: the need is a Fabric administrator removing any service principal profile in the tenant.
Choose this operation when: the need is a service principal viewing its own list of profiles.
