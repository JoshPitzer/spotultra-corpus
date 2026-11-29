---
plane: Fabric
spotultra_id: "112"
operation_id: Workspaces_GetWorkspace
capability: tenant-inventory-audit/admin-workspaces/get
method: GET
path: /v1/admin/workspaces/{workspaceId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 112 — Workspaces_GetWorkspace

## Operation

GET `/v1/admin/workspaces/{workspaceId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the properties of one specific workspace, identified by its workspace id, from anywhere in the tenant — including workspaces the caller does not personally belong to.

## What it returns or changes

The response is a single `Workspace` record containing the workspace's id, name, type, state, the capacity and domain it's assigned to, and any applied tags. When the workspace has customer-managed-key (CMK) encryption configured, the record also includes an `encryption` object with the current status, key identifier, and — during a transition between keys — the previous status and key identifier.

## Who can call it and at what scope

This is a Fabric tenant-admin operation under the `/admin/` path: it can retrieve any workspace in the tenant by id, not only workspaces the caller is a member of. The caller must be a Fabric administrator, or authenticate using a service principal. The required delegated scope is Tenant.Read.All or Tenant.ReadWrite.All. Supported identities are a user (holding Fabric administrator rights) or a service principal / managed identity.

## Limitations

Maximum 200 requests per hour. This API is part of a Preview release and is provided for evaluation and development purposes only; it isn't recommended for production use.
