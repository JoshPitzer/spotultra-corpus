---
plane: Fabric
spotultra_id: "720"
operation_id: Workspaces_GetWorkspaceEncryption
capability: workspaces-folders/workspace-encryption/get-workspace-encryption
method: GET
path: /v1/workspaces/{workspaceId}/encryption
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---
# Fabric 720 — Workspaces_GetWorkspaceEncryption

## Commonly confused with

### Fabric 726 — Workspaces_AssignWorkspaceEncryption

This operation only reads the encryption configuration; sibling Fabric 726 changes it by
assigning a key.

Choose Fabric 726 when: you are changing the encryption key, not just checking it.
Choose this operation when: you only want to see the current encryption status.

### Fabric 727 — Workspaces_ResetWorkspaceEncryption

This operation reads the current encryption settings; sibling Fabric 727 removes the
customer-managed key configuration.

Choose Fabric 727 when: you are removing the CMK configuration.
Choose this operation when: you only want to see the current status.
