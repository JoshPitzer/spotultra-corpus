---
plane: Fabric
spotultra_id: "720"
operation_id: Workspaces_GetWorkspaceEncryption
capability: workspaces-folders/workspace-encryption/get-workspace-encryption
method: GET
path: /v1/workspaces/{workspaceId}/encryption
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---
# Fabric 720 — Workspaces_GetWorkspaceEncryption

## Use this when

- You want to see whether a workspace has a customer-managed key assigned, and its status.
- You are polling after an assign or reset to confirm the change took effect.
