---
plane: Fabric
spotultra_id: "112"
operation_id: Workspaces_GetWorkspace
capability: tenant-inventory-audit/admin-workspaces/get
method: GET
path: /v1/admin/workspaces/{workspaceId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 112 — Workspaces_GetWorkspace

## Use this when

- You're a Fabric administrator and already know a workspace's id and need that one workspace's full properties.
- You need to confirm a specific workspace's current state, capacity assignment, or domain as part of a tenant-wide investigation.
- You're following up on a tenant-wide workspace list from a separate scan and need the full details of one particular workspace.
- You need to check a specific workspace's customer-managed-key (CMK) encryption status and key identifier.
- You want to confirm a workspace's properties without belonging to it yourself, using your Fabric administrator rights.
