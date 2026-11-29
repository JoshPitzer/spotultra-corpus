---
plane: Fabric
spotultra_id: "112"
operation_id: Workspaces_GetWorkspace
capability: tenant-inventory-audit/admin-workspaces/get
method: GET
path: /v1/admin/workspaces/{workspaceId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 112 — Workspaces_GetWorkspace

## Commonly confused with

### Fabric 105 — Workspaces_ListWorkspaces

This operation lists all workspaces tenant-wide rather than retrieving one by id.

Choose Fabric 105 when: the workspace id isn't known yet, or the goal is a tenant-wide inventory rather than a single workspace.
Choose this operation when: the workspace id is already known and only that one workspace's properties are needed.

### Fabric 109 — Workspaces_ListGitConnections

This operation discovers Git connections across workspaces rather than reading one workspace's properties.

Choose Fabric 109 when: the goal is to find which workspaces are connected to a Git repository, tenant-wide.
Choose this operation when: the goal is to read the properties of one specific, already-identified workspace.

### Fabric 574 — Workspaces_RestoreWorkspace

This operation restores a deleted workspace rather than reading an active one's properties.

Choose Fabric 574 when: the workspace has been deleted and needs to be brought back.
Choose this operation when: the goal is simply to read a workspace's current properties, not to restore it.
