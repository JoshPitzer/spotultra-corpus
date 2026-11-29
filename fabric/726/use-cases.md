---
plane: Fabric
spotultra_id: "726"
operation_id: Workspaces_AssignWorkspaceEncryption
capability: workspaces-folders/workspace-encryption/assign-workspace-encryption
method: POST
path: /v1/workspaces/{workspaceId}/encryption/assign
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---
# Fabric 726 — Workspaces_AssignWorkspaceEncryption

## 1. Enabling customer-managed key encryption for a compliance requirement

A security administrator assigns a customer-managed key to a workspace to satisfy a compliance
requirement that tenant data be encrypted with a key the organization controls.
