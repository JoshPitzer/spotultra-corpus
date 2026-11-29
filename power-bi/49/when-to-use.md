---
plane: PowerBI
spotultra_id: "49"
operation_id: Profiles_GetProfilesAsAdmin
capability: tenant-identity/service-principal-profiles/list
method: GET
path: /v1.0/myorg/admin/profiles
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 49 — Profiles_GetProfilesAsAdmin

## Use this when

- A tenant administrator needs a full inventory of every service principal profile in the organization, across all service principals, not just those belonging to one app.
- A tenant administrator is auditing which service principal owns a specific profile, using `$filter` on `servicePrincipalId` or `id` to pin it down.
- A tenant administrator is investigating governance of Power BI Embedded multi-tenancy usage and needs to see how many profiles each service principal in the tenant has created.
- A tenant administrator needs to look up a profile by its display name across the whole tenant, without knowing in advance which service principal created it.
- A tenant administrator is paging through a large, organization-wide set of service principal profiles for a periodic compliance review.
