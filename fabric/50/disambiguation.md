---
plane: Fabric
spotultra_id: "50"
operation_id: Domains_AssignDomainWorkspacesByPrincipals
capability: domains/domain-workspaces/assign-by-principals
method: POST
path: /v1/admin/domains/{domainId}/assignWorkspacesByPrincipals
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 50 — Domains_AssignDomainWorkspacesByPrincipals

## Commonly confused with

### Fabric 48 — Domains_AssignDomainWorkspacesByIds

Sibling 48 assigns a specific, named set of workspaces to a domain by their own workspace IDs, rather than by who administers them.

Choose Fabric 48 when: the goal is to assign specific, named workspaces by their own IDs.
Choose this operation when: the goal is to assign whatever workspaces particular principals administer.

### Fabric 49 — Domains_AssignDomainWorkspacesByCapacities

Sibling 49 assigns every workspace residing on named capacities to a domain, rather than by admin permission.

Choose Fabric 49 when: the goal is to bring in whatever workspaces reside on particular capacities.
Choose this operation when: the goal is to bring in whatever workspaces particular people or service principals administer.

### Fabric 55 — Domains_UnassignAllDomainWorkspaces

Sibling 55 removes every workspace currently assigned to a domain, with no selection by principal or ID.

Choose Fabric 55 when: the goal is to clear a domain of all its workspace assignments entirely.
Choose this operation when: the goal is to add workspaces administered by particular principals to a domain.

### Fabric 56 — Domains_UnassignDomainWorkspacesByIds

Sibling 56 removes specific, named workspaces from a domain by their workspace IDs.

Choose Fabric 56 when: the goal is to take particular workspaces out of a domain.
Choose this operation when: the goal is to add workspaces administered by particular principals into a domain.

### Fabric 57 — Domains_ListDomainWorkspaces

Sibling 57 only reads and returns the workspaces already assigned to a domain; it makes no changes.

Choose Fabric 57 when: the goal is to see which workspaces are currently in a domain.
Choose this operation when: the goal is to change domain membership by assigning workspaces administered by particular principals.
