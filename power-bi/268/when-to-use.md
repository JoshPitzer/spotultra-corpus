---
plane: PowerBI
spotultra_id: "268"
operation_id: Profiles_GetProfiles
capability: tenant-identity/service-principal-profiles/list
method: GET
path: /v1.0/myorg/profiles
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 268 — Profiles_GetProfiles

## Use this when

- A multi-tenant embedding application, calling as its own service principal, needs to enumerate the profiles it has already created for its end customers.
- An app needs to look up one of its own service principal profiles by display name before using it, rather than hard-coding a profile ID.
- An embedding solution wants to page through its own profile list to build an internal directory of the tenant identities it manages.
- A service needs to confirm how many profiles it currently owns before creating another one, since a single service principal can hold up to 100,000 profiles.
- An automated job periodically reconciles its own profile list against its customer database, using this call to fetch the current set of profiles it owns.
