---
plane: Fabric
spotultra_id: "49"
operation_id: Domains_AssignDomainWorkspacesByCapacities
capability: domains/domain-workspaces/assign-by-capacities
method: POST
path: /v1/admin/domains/{domainId}/assignWorkspacesByCapacities
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 49 — Domains_AssignDomainWorkspacesByCapacities

## Use this when

- You want every workspace hosted on a given capacity to land in the same domain, without listing workspace IDs one by one.
- A capacity is dedicated to a business unit or region, and all its current and future workload should be governed under one domain.
- You're consolidating domain governance for capacity-based groupings rather than individual workspaces.
- You don't know or don't want to enumerate the exact workspaces on a capacity, but you do know which capacities should map to which domain.
- You're standardizing domain assignment across several capacities in one operation per capacity set.
