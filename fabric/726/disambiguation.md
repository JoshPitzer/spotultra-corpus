---
plane: Fabric
spotultra_id: "726"
operation_id: Workspaces_AssignWorkspaceEncryption
capability: workspaces-folders/workspace-encryption/assign-workspace-encryption
method: POST
path: /v1/workspaces/{workspaceId}/encryption/assign
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---
# Fabric 726 — Workspaces_AssignWorkspaceEncryption

## Commonly confused with

### Fabric 720 — Workspaces_GetWorkspaceEncryption

This operation assigns a customer-managed key; sibling Fabric 720 only reads the current status.

Choose Fabric 720 when: you just want to check the current status.
Choose this operation when: you are assigning or changing the customer-managed key.

### Fabric 727 — Workspaces_ResetWorkspaceEncryption

This operation assigns a customer-managed key; sibling Fabric 727 removes the CMK configuration
entirely.

Choose Fabric 727 when: you want to remove CMK encryption, not assign a key.
Choose this operation when: you want the workspace encrypted with a specific customer-managed key.
