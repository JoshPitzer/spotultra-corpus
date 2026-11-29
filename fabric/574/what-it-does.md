---
plane: Fabric
spotultra_id: "574"
operation_id: Workspaces_RestoreWorkspace
capability: tenant-inventory-audit/admin-workspaces/restore
method: POST
path: /v1/admin/workspaces/{workspaceId}/restore
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 574 — Workspaces_RestoreWorkspace

## Operation

POST `/v1/admin/workspaces/{workspaceId}/restore` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation restores a workspace that has been deleted, identified by its workspace id. The caller supplies the id of a new administrator principal to assign to the restored workspace — a user, service principal, group, service principal profile, or the entire tenant — and, if the workspace being restored is a "My workspace," a new workspace name is mandatory. The new administrator is given by its Microsoft Entra object ID. To name the new owner by email address, PowerBI 37 (`Groups_RestoreDeletedGroupAsAdmin`) restores the same workspace on the Power BI plane.

## What it returns or changes

This is a write operation: it changes the deleted workspace's state back to active and assigns the specified principal as its new administrator. When restoring a "My workspace," the new name supplied in `newWorkspaceName` is applied to the restored workspace. A 200 response confirms the restore completed successfully.

## Who can call it and at what scope

This is a Fabric tenant-admin operation under the `/admin/` path: it can restore any deleted workspace anywhere in the tenant, not only workspaces the caller previously belonged to. The caller must have Fabric administrator rights. The required delegated scope is Tenant.ReadWrite.All. Supported identities are a user (holding Fabric administrator rights) or a service principal / managed identity.

## Limitations

Maximum ten requests per minute. This API is part of a Preview release and is provided for evaluation and development purposes only; it isn't recommended for production use.
