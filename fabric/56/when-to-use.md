---
plane: Fabric
spotultra_id: "56"
operation_id: Domains_UnassignDomainWorkspacesByIds
capability: domains/domain-workspaces/unassign-by-ids
method: POST
path: /v1/admin/domains/{domainId}/unassignWorkspaces
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 56 — Domains_UnassignDomainWorkspacesByIds

## Use this when

- You know the exact workspaces that no longer belong in a domain and want to remove precisely those, by ID.
- A handful of workspaces were assigned to a domain by mistake and need to be taken back out, without disturbing the domain's other assignments.
- A workspace is moving to a different domain and needs to be detached from its current one first, or as part of the same cleanup.
- You already have the workspace IDs (from a report or another lookup) and want to unassign exactly that list from a domain.
