---
plane: Fabric
spotultra_id: "58"
operation_id: Domains_GetDomain
capability: domains/domains/get
method: GET
path: /v1/admin/domains/{domainId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 58 — Domains_GetDomain

## Use this when

- As a Fabric administrator, I need to look up any domain's information tenant-wide, not just ones I have direct access to.
- I need to check a domain's default sensitivity label.
- I'm auditing domain configuration and need the current, non-preview version of the admin API.
- I want to confirm a domain's details before an administrative change, using the stable release version.
