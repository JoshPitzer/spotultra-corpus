---
plane: Fabric
spotultra_id: "49"
operation_id: Domains_AssignDomainWorkspacesByCapacities
capability: domains/domain-workspaces/assign-by-capacities
method: POST
path: /v1/admin/domains/{domainId}/assignWorkspacesByCapacities
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 49 — Domains_AssignDomainWorkspacesByCapacities

## Commonly confused with

### Fabric 48 — Domains_AssignDomainWorkspacesByIds

Sibling 48 assigns a specific, named set of workspaces to a domain by their own workspace IDs, rather than by the capacity they reside on.

Choose Fabric 48 when: the goal is to assign specific, named workspaces by their own IDs.
Choose this operation when: the goal is to assign every workspace on named capacities, without listing workspace IDs.

### Fabric 50 — Domains_AssignDomainWorkspacesByPrincipals

Sibling 50 assigns workspaces to a domain indirectly, by naming security principals — every workspace where one of the named principals holds admin permission is assigned.

Choose Fabric 50 when: the goal is to bring in whatever workspaces particular people or service principals administer.
Choose this operation when: the goal is to bring in whatever workspaces reside on particular capacities.

### Fabric 55 — Domains_UnassignAllDomainWorkspaces

Sibling 55 removes every workspace currently assigned to a domain, with no selection by capacity or ID.

Choose Fabric 55 when: the goal is to clear a domain of all its workspace assignments entirely.
Choose this operation when: the goal is to add workspaces on particular capacities to a domain.

### Fabric 56 — Domains_UnassignDomainWorkspacesByIds

Sibling 56 removes specific, named workspaces from a domain by their workspace IDs.

Choose Fabric 56 when: the goal is to take particular workspaces out of a domain.
Choose this operation when: the goal is to add every workspace on particular capacities into a domain.

### Fabric 57 — Domains_ListDomainWorkspaces

Sibling 57 only reads and returns the workspaces already assigned to a domain; it makes no changes.

Choose Fabric 57 when: the goal is to see which workspaces are currently in a domain.
Choose this operation when: the goal is to change domain membership by assigning every workspace on named capacities.
