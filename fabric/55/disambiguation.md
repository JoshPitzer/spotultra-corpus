---
plane: Fabric
spotultra_id: "55"
operation_id: Domains_UnassignAllDomainWorkspaces
capability: domains/domain-workspaces/unassign-all
method: POST
path: /v1/admin/domains/{domainId}/unassignAllWorkspaces
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 55 — Domains_UnassignAllDomainWorkspaces

## Commonly confused with

### Fabric 48 — Domains_AssignDomainWorkspacesByIds

Sibling 48 assigns specific, named workspaces to a domain by their workspace IDs — the opposite direction of change from this operation.

Choose Fabric 48 when: the goal is to add particular workspaces to a domain.
Choose this operation when: the goal is to remove every workspace currently in a domain.

### Fabric 49 — Domains_AssignDomainWorkspacesByCapacities

Sibling 49 assigns every workspace on named capacities to a domain — the opposite direction of change from this operation.

Choose Fabric 49 when: the goal is to add every workspace on particular capacities to a domain.
Choose this operation when: the goal is to remove every workspace currently in a domain.

### Fabric 50 — Domains_AssignDomainWorkspacesByPrincipals

Sibling 50 assigns workspaces to a domain by matching them to specific security principals — the opposite direction of change from this operation.

Choose Fabric 50 when: the goal is to add workspaces administered by particular principals to a domain.
Choose this operation when: the goal is to remove every workspace currently in a domain.

### Fabric 56 — Domains_UnassignDomainWorkspacesByIds

Sibling 56 removes only specific, named workspaces from a domain by their workspace IDs, leaving the rest of the domain's assignments untouched.

Choose Fabric 56 when: the goal is to remove particular workspaces from a domain while keeping the others assigned.
Choose this operation when: the goal is to remove every workspace in the domain, with no selection.

### Fabric 57 — Domains_ListDomainWorkspaces

Sibling 57 only reads and returns the workspaces currently assigned to a domain; it makes no changes.

Choose Fabric 57 when: the goal is to see which workspaces are currently in a domain.
Choose this operation when: the goal is to clear the domain of all its workspace assignments.
