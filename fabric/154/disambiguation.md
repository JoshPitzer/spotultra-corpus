---
plane: Fabric
spotultra_id: "154"
operation_id: Workspaces_AssignToDomain
capability: workspaces-folders/domain-assignment/assign
method: POST
path: /v1/workspaces/{workspaceId}/assignToDomain
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 154 — Workspaces_AssignToDomain

## Commonly confused with

### Fabric 636 — Workspaces_UnassignFromDomain

This operation removes a workspace's existing domain assignment rather than creating one; it takes only the workspace ID and no domain ID, since it clears whatever domain the workspace currently belongs to.

Choose Fabric 636 when: a workspace needs to be taken out of its current domain, with no new domain to assign it to.
Choose this operation when: a workspace needs to be placed into a domain, whether it currently has no domain or a different one.
