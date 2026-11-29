---
plane: Fabric
spotultra_id: "48"
operation_id: Domains_AssignDomainWorkspacesByIds
capability: domains/domain-workspaces/assign-by-ids
method: POST
path: /v1/admin/domains/{domainId}/assignWorkspaces
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 48 — Domains_AssignDomainWorkspacesByIds

## Commonly confused with

### Fabric 49 — Domains_AssignDomainWorkspacesByCapacities

Sibling 49 assigns workspaces to a domain indirectly, by naming capacities rather than workspaces — every workspace currently residing on the named capacities is assigned, whatever those workspaces happen to be.

Choose Fabric 49 when: the goal is to bring an entire capacity's worth of workspaces into a domain without knowing or listing each workspace ID.
Choose this operation when: the goal is to assign a specific, named set of workspaces by their own IDs.

### Fabric 50 — Domains_AssignDomainWorkspacesByPrincipals

Sibling 50 assigns workspaces to a domain indirectly, by naming security principals — every workspace where one of the named principals holds admin permission is assigned.

Choose Fabric 50 when: the goal is to bring in whatever workspaces particular people or service principals administer, without listing workspace IDs.
Choose this operation when: the goal is to assign a specific, named set of workspaces by their own IDs.

### Fabric 55 — Domains_UnassignAllDomainWorkspaces

Sibling 55 removes every workspace currently assigned to a domain, with no selection by ID.

Choose Fabric 55 when: the goal is to clear a domain of all its workspace assignments entirely.
Choose this operation when: the goal is to add specific workspaces to a domain by their IDs.

### Fabric 56 — Domains_UnassignDomainWorkspacesByIds

Sibling 56 removes specific, named workspaces from a domain by their workspace IDs — the reverse of this operation.

Choose Fabric 56 when: the goal is to take particular workspaces out of a domain.
Choose this operation when: the goal is to put particular workspaces into a domain.

### Fabric 57 — Domains_ListDomainWorkspaces

Sibling 57 only reads and returns the workspaces already assigned to a domain; it makes no changes.

Choose Fabric 57 when: the goal is to see which workspaces are currently in a domain.
Choose this operation when: the goal is to change domain membership by assigning specific workspaces.
