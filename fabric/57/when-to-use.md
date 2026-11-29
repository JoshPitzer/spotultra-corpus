---
plane: Fabric
spotultra_id: "57"
operation_id: Domains_ListDomainWorkspaces
capability: domains/domain-workspaces/list-workspaces
method: GET
path: /v1/admin/domains/{domainId}/workspaces
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 57 — Domains_ListDomainWorkspaces

## Use this when

- You want to see which workspaces currently belong to a specific domain.
- You need to audit a domain's membership before making changes to it.
- You're verifying that a recent assignment or unassignment actually took effect.
- You need the full, current roster of a domain's workspaces to report on or reconcile against another source.
- You want to confirm a domain is empty, or find out exactly how many and which workspaces it still holds.
