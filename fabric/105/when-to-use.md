---
plane: Fabric
spotultra_id: "105"
operation_id: Workspaces_ListWorkspaces
capability: tenant-inventory-audit/admin-workspaces/list
method: GET
path: /v1/admin/workspaces
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 105 — Workspaces_ListWorkspaces

## Use this when

- You're a Fabric administrator and need a complete inventory of every workspace in the tenant, not just the ones you personally belong to.
- You want to find every deleted workspace tenant-wide, for example before deciding whether to restore one.
- You need to see which workspaces are assigned to a particular capacity, across the whole organization.
- You're auditing customer-managed-key (CMK) encryption coverage and need each workspace's encryption status alongside its other properties.
- You want to filter the tenant's workspaces by type — personal, standard, or admin monitoring workspaces — for a governance report.
- You're building a tenant-wide workspace inventory job and need to page through the full set using the continuation token.
