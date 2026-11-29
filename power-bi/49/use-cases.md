---
plane: PowerBI
spotultra_id: "49"
operation_id: Profiles_GetProfilesAsAdmin
capability: tenant-identity/service-principal-profiles/list
method: GET
path: /v1.0/myorg/admin/profiles
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 49 — Profiles_GetProfilesAsAdmin

## 1. Building a tenant-wide inventory of service principal profiles

A tenant administrator wants a complete inventory of every service principal profile in the organization, across all the apps and embedding solutions that use them, not just those belonging to one service principal. Listing profiles as an admin returns the full organization-wide set.

## 2. Tracing which service principal owns a specific profile

A tenant administrator finds a profile ID referenced in an access or billing report and needs to know which service principal created it. Filtering this admin listing by `id` returns that profile along with its owning `servicePrincipalId`.

## 3. Auditing profile usage across all embedding apps

A tenant administrator is reviewing how many service principal profiles each app registration in the tenant has created, as part of a periodic governance review of Power BI Embedded multi-tenancy usage. Filtering this admin listing by `servicePrincipalId` shows all the profiles belonging to a given service principal.
