---
plane: Fabric
spotultra_id: "720"
operation_id: Workspaces_GetWorkspaceEncryption
capability: workspaces-folders/workspace-encryption/get-workspace-encryption
method: GET
path: /v1/workspaces/{workspaceId}/encryption
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---
# Fabric 720 — Workspaces_GetWorkspaceEncryption

## 1. Confirming a workspace's encryption status after a key assignment

After assigning a customer-managed key to a workspace, an administrator polls the encryption
settings to confirm the status has moved from in-progress to active.
