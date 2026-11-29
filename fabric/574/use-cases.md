---
plane: Fabric
spotultra_id: "574"
operation_id: Workspaces_RestoreWorkspace
capability: tenant-inventory-audit/admin-workspaces/restore
method: POST
path: /v1/admin/workspaces/{workspaceId}/restore
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 574 — Workspaces_RestoreWorkspace

## 1. Reversing an accidental workspace deletion

A user reports that their workspace was deleted by mistake, and a Fabric administrator confirms the workspace id from a tenant-wide scan of deleted workspaces. Calling this operation with that workspace id and a new administrator principal restores the workspace.

## 2. Restoring a deleted workspace with a new owner

The person who owned a deleted workspace has left the organization, and an administrator needs to restore the workspace under a different, currently active administrator. Supplying that new administrator's principal in the restore request assigns them as the restored workspace's admin.

## 3. Restoring a deleted "My workspace" under a new name

An administrator needs to restore a deleted personal "My workspace" for a user. Because restoring "My workspace" requires a new name, the administrator supplies `newWorkspaceName` along with the new administrator principal to complete the restore.
