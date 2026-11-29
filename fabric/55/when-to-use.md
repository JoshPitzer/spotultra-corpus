---
plane: Fabric
spotultra_id: "55"
operation_id: Domains_UnassignAllDomainWorkspaces
capability: domains/domain-workspaces/unassign-all
method: POST
path: /v1/admin/domains/{domainId}/unassignAllWorkspaces
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 55 — Domains_UnassignAllDomainWorkspaces

## Use this when

- You need to completely clear a domain's workspace membership before restructuring it.
- A domain is being retired or replaced, and every workspace currently in it needs to be freed up first.
- You want to reset a domain to an empty state rather than removing workspaces one by one.
- A domain's assignments have grown incorrect or stale and it is simpler to clear all of them and reassign cleanly than to review each one.
