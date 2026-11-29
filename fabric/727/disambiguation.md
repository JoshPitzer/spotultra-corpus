---
plane: Fabric
spotultra_id: "727"
operation_id: Workspaces_ResetWorkspaceEncryption
capability: workspaces-folders/workspace-encryption/reset-workspace-encryption
method: POST
path: /v1/workspaces/{workspaceId}/encryption/reset
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---
# Fabric 727 — Workspaces_ResetWorkspaceEncryption

## Commonly confused with

### Fabric 726 — Workspaces_AssignWorkspaceEncryption

This operation removes the customer-managed key configuration; sibling Fabric 726 assigns one.

Choose Fabric 726 when: you want to assign a key, not remove the configuration.
Choose this operation when: you want to stop using a customer-managed key.
