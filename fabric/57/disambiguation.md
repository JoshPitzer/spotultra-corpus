---
plane: Fabric
spotultra_id: "57"
operation_id: Domains_ListDomainWorkspaces
capability: domains/domain-workspaces/list-workspaces
method: GET
path: /v1/admin/domains/{domainId}/workspaces
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 57 — Domains_ListDomainWorkspaces

## Commonly confused with

### Fabric 48 — Domains_AssignDomainWorkspacesByIds

Sibling 48 assigns specific, named workspaces to a domain by their workspace IDs; it is a write operation and returns no listing.

Choose Fabric 48 when: the goal is to add particular workspaces to a domain.
Choose this operation when: the goal is to see which workspaces are currently in a domain.

### Fabric 49 — Domains_AssignDomainWorkspacesByCapacities

Sibling 49 assigns every workspace on named capacities to a domain; it is a write operation and returns no listing.

Choose Fabric 49 when: the goal is to add every workspace on particular capacities to a domain.
Choose this operation when: the goal is to see which workspaces are currently in a domain.

### Fabric 50 — Domains_AssignDomainWorkspacesByPrincipals

Sibling 50 assigns workspaces to a domain by matching them to specific security principals; it is a write operation and returns no listing.

Choose Fabric 50 when: the goal is to add workspaces administered by particular principals to a domain.
Choose this operation when: the goal is to see which workspaces are currently in a domain.

### Fabric 55 — Domains_UnassignAllDomainWorkspaces

Sibling 55 unassigns every workspace currently in a domain; it is a write operation and changes tenant state rather than reading it.

Choose Fabric 55 when: the goal is to clear a domain of all its workspace assignments.
Choose this operation when: the goal is to see which workspaces are currently in a domain, without changing anything.

### Fabric 56 — Domains_UnassignDomainWorkspacesByIds

Sibling 56 unassigns specific, named workspaces from a domain by their workspace IDs; it is a write operation and changes tenant state rather than reading it.

Choose Fabric 56 when: the goal is to remove particular workspaces from a domain.
Choose this operation when: the goal is to see which workspaces are currently in a domain, without changing anything.
