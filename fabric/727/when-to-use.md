---
plane: Fabric
spotultra_id: "727"
operation_id: Workspaces_ResetWorkspaceEncryption
capability: workspaces-folders/workspace-encryption/reset-workspace-encryption
method: POST
path: /v1/workspaces/{workspaceId}/encryption/reset
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---
# Fabric 727 — Workspaces_ResetWorkspaceEncryption

## Use this when

- You want to remove a workspace's customer-managed key configuration.
- You are reverting a workspace to Microsoft-managed encryption.
