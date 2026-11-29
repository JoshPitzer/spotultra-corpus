---
plane: Fabric
spotultra_id: "62"
operation_id: Domains_ListDomains
capability: domains/domains/list
method: GET
path: /v1/admin/domains
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 62 — Domains_ListDomains

## Use this when

- As a Fabric administrator, I need a complete list of every domain in the tenant, not just the ones I can see through my own access.
- I want to find domains that have workspaces assigned to them.
- I need to see which domains are non-empty as part of a cleanup effort.
- I'm building a tenant-wide domain governance report and need the current, non-preview admin listing.
