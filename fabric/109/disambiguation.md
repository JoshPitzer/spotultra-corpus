---
plane: Fabric
spotultra_id: "109"
operation_id: Workspaces_ListGitConnections
capability: tenant-inventory-audit/admin-workspaces/discover-git-connections
method: GET
path: /v1/admin/workspaces/discoverGitConnections
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 109 — Workspaces_ListGitConnections

## Commonly confused with

### Fabric 105 — Workspaces_ListWorkspaces

This operation lists workspaces themselves tenant-wide, not their Git repository connections.

Choose Fabric 105 when: the goal is a tenant-wide inventory of workspaces — their type, state, capacity, and tags.
Choose this operation when: the goal is discovering which workspaces are connected to a Git repository and what that connection looks like.

### Fabric 112 — Workspaces_GetWorkspace

This operation retrieves one workspace's properties rather than discovering Git connections across workspaces.

Choose Fabric 112 when: a specific workspace's id is already known and its properties are needed.
Choose this operation when: the goal is to discover Git connections across many workspaces, not to read one workspace's properties.

### Fabric 574 — Workspaces_RestoreWorkspace

This operation restores a deleted workspace rather than discovering Git connections.

Choose Fabric 574 when: a specific deleted workspace needs to be brought back.
Choose this operation when: the goal is to discover Git repository connections across the tenant's workspaces.
