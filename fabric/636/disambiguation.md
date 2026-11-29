---
plane: Fabric
spotultra_id: "636"
operation_id: Workspaces_UnassignFromDomain
capability: workspaces-folders/domain-assignment/unassign
method: POST
path: /v1/workspaces/{workspaceId}/unassignFromDomain
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 636 — Workspaces_UnassignFromDomain

## Commonly confused with

### Fabric 154 — Workspaces_AssignToDomain

This operation creates a domain assignment for a workspace rather than removing one; it requires a `domainId` in the request body naming the domain the workspace should be placed into.

Choose Fabric 154 when: a workspace needs to be placed into a domain, whether it currently has no domain or a different one.
Choose this operation when: a workspace needs to be taken out of its current domain, with no new domain to assign it to.
