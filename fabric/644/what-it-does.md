---
plane: Fabric
spotultra_id: "644"
operation_id: Workspaces_ListWorkspaceAccessDetails
capability: user-access/access-details/workspace
method: GET
path: /v1/admin/workspaces/{workspaceId}/users
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 644 — Workspaces_ListWorkspaceAccessDetails

## Operation

GET `/v1/admin/workspaces/{workspaceId}/users` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of users, groups, and service principals that have access to a specified Fabric workspace as a whole, together with each principal's workspace-level role — Admin, Member, Contributor, or Viewer. It targets one workspace, identified by its ID, and covers workspace membership, not the permissions on any single item inside that workspace.

This API is part of a Preview release and is provided for evaluation and development purposes only; it may change based on feedback and is not recommended for production use.

## What it returns or changes

The response is a `WorkspaceAccessDetailsResponse` with an `accessDetails` array. Each entry names a `principal` (a User, ServicePrincipal, Group, ServicePrincipalProfile, or EntireTenant, including its display name) and that principal's `workspaceAccessDetails` — the workspace `type` (Personal, Workspace, or AdminWorkspace) and the `workspaceRole` the principal holds. Nothing is changed by this call; it is read-only.

## Who can call it and at what scope

This is a tenant-wide admin operation: it runs against the Fabric Admin API and can return the access list for any workspace in the tenant, not only workspaces the caller is a member of. The caller must be a Fabric administrator, or authenticate using a service principal, and must present the `Tenant.Read.All` or `Tenant.ReadWrite.All` delegated scope. Both user identities and service principals or managed identities are supported.

## Limitations

Maximum 200 requests per hour. This API is part of a Preview release: it is provided for evaluation and development purposes only, may change based on feedback, and is not recommended for production use. A `429 Too Many Requests` response returns a `Retry-After` header. Common error codes: `EntityNotFound` (the workspace ID doesn't exist) and `InsufficientPrivileges` (the caller doesn't have permissions to call the API).
