---
plane: Fabric
spotultra_id: "56"
operation_id: Domains_UnassignDomainWorkspacesByIds
capability: domains/domain-workspaces/unassign-by-ids
method: POST
path: /v1/admin/domains/{domainId}/unassignWorkspaces
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 56 — Domains_UnassignDomainWorkspacesByIds

## Commonly confused with

### Fabric 48 — Domains_AssignDomainWorkspacesByIds

Sibling 48 assigns specific, named workspaces to a domain by their workspace IDs — the reverse of this operation.

Choose Fabric 48 when: the goal is to put particular workspaces into a domain.
Choose this operation when: the goal is to take particular workspaces out of a domain.

### Fabric 49 — Domains_AssignDomainWorkspacesByCapacities

Sibling 49 assigns every workspace on named capacities to a domain, rather than removing specific workspaces by ID.

Choose Fabric 49 when: the goal is to add every workspace on particular capacities to a domain.
Choose this operation when: the goal is to remove particular, named workspaces from a domain.

### Fabric 50 — Domains_AssignDomainWorkspacesByPrincipals

Sibling 50 assigns workspaces to a domain by matching them to specific security principals, rather than removing specific workspaces by ID.

Choose Fabric 50 when: the goal is to add workspaces administered by particular principals to a domain.
Choose this operation when: the goal is to remove particular, named workspaces from a domain.

### Fabric 55 — Domains_UnassignAllDomainWorkspaces

Sibling 55 unassigns every workspace currently in a domain, with no selection by ID, unlike this operation which targets only the workspaces named.

Choose Fabric 55 when: the goal is to clear a domain of all its workspace assignments entirely.
Choose this operation when: the goal is to remove only specific, named workspaces while leaving the rest assigned.

### Fabric 57 — Domains_ListDomainWorkspaces

Sibling 57 only reads and returns the workspaces currently assigned to a domain; it makes no changes.

Choose Fabric 57 when: the goal is to see which workspaces are currently in a domain.
Choose this operation when: the goal is to remove specific workspaces from a domain by their IDs.
