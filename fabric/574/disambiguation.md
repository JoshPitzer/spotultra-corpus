---
plane: Fabric
spotultra_id: "574"
operation_id: Workspaces_RestoreWorkspace
capability: tenant-inventory-audit/admin-workspaces/restore
method: POST
path: /v1/admin/workspaces/{workspaceId}/restore
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 574 — Workspaces_RestoreWorkspace

## Commonly confused with

### Fabric 105 — Workspaces_ListWorkspaces

This operation lists all workspaces tenant-wide rather than restoring a deleted one.

Choose Fabric 105 when: the goal is to find which workspaces exist or are deleted, for example before deciding whether to restore one.
Choose this operation when: a specific deleted workspace has already been identified and needs to be brought back.

### Fabric 109 — Workspaces_ListGitConnections

This operation discovers Git connections across workspaces rather than restoring a deleted workspace.

Choose Fabric 109 when: the goal is to find which workspaces are connected to a Git repository.
Choose this operation when: the goal is to restore a specific deleted workspace.

### Fabric 112 — Workspaces_GetWorkspace

This operation reads an active workspace's properties rather than restoring a deleted one.

Choose Fabric 112 when: the workspace is still active and its current properties need to be read.
Choose this operation when: the workspace has been deleted and needs to be restored.

### PowerBI 37 — Groups_RestoreDeletedGroupAsAdmin

Restores the same deleted workspace through the Power BI plane, and takes the new owner's sign-in name (email address) where this operation takes only the new administrator's Microsoft Entra object ID.

Choose PowerBI 37 when: the person names the new owner by email address or sign-in name and the user's object ID is not known.
Choose this operation when: the new administrator's object ID is known, or the new administrator is a group, a service principal or the entire tenant, which PowerBI 37 does not take.
