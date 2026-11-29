---
plane: Fabric
spotultra_id: "727"
operation_id: Workspaces_ResetWorkspaceEncryption
capability: workspaces-folders/workspace-encryption/reset-workspace-encryption
method: POST
path: /v1/workspaces/{workspaceId}/encryption/reset
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---
# Fabric 727 — Workspaces_ResetWorkspaceEncryption

## 1. Reverting to Microsoft-managed encryption

An administrator resets a workspace's encryption configuration, removing the customer-managed
key so the workspace reverts to Microsoft-managed encryption.
