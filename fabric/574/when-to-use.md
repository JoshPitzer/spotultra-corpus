---
plane: Fabric
spotultra_id: "574"
operation_id: Workspaces_RestoreWorkspace
capability: tenant-inventory-audit/admin-workspaces/restore
method: POST
path: /v1/admin/workspaces/{workspaceId}/restore
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 574 — Workspaces_RestoreWorkspace

## Use this when

- You're a Fabric administrator and need to bring back a workspace that was previously deleted.
- You've identified a deleted workspace, by id, in a tenant-wide inventory and now need to restore it.
- You need to assign a new administrator — a user, group, service principal, or the entire tenant — to a workspace as part of restoring it.
- You're restoring a deleted "My workspace" and need to give it a new name as part of the restore.
- You need to reverse an accidental workspace deletion for someone in the organization.
- The new administrator's Microsoft Entra object ID is known. A new owner named only by email address is given through PowerBI 37, which restores the same workspace.
