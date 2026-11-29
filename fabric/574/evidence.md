---
plane: Fabric
spotultra_id: "574"
operation_id: Workspaces_RestoreWorkspace
capability: tenant-inventory-audit/admin-workspaces/restore
method: POST
path: /v1/admin/workspaces/{workspaceId}/restore
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 574 — Workspaces_RestoreWorkspace

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/admin-workspaces.json` — the operation located by `"x-spotultra-spotultra-id": "574"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/admin-workspaces.json` (spec record)

Restores a deleted workspace. (`paths["/v1/admin/workspaces/{workspaceId}/restore"]["post"].summary`)
This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. (`paths["/v1/admin/workspaces/{workspaceId}/restore"]["post"].description`)
Permissions: The caller must have Fabric administrator rights. (`paths["/v1/admin/workspaces/{workspaceId}/restore"]["post"].description`)
Required Delegated Scopes: Tenant.ReadWrite.All. (`paths["/v1/admin/workspaces/{workspaceId}/restore"]["post"].description`)
Limitations: Maximum ten requests per minute. (`paths["/v1/admin/workspaces/{workspaceId}/restore"]["post"].description`)
Responses: 200 OK — "Restore workspace successfully" (`paths["/v1/admin/workspaces/{workspaceId}/restore"]["post"].responses["200"].description`); 429 Too Many Requests returns a `Retry-After` header; other status codes include `UnknownError` — an error occurred.

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/workspaces/restore-workspace

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/admin/workspaces/{workspaceId}/restore`.
URI parameters: `workspaceId` (path, required, uuid) — the workspace ID.
Request body (`RestoreWorkspaceRequest`): `newWorkspaceAdminPrincipal` — the workspace's admin (a `UserPrincipal`, `ServicePrincipalPrincipal`, `GroupPrincipal`, `ServicePrincipalProfilePrincipal`, or `EntireTenantPrincipal`); `newWorkspaceName` — the name of the workspace, mandatory if the restore request is for "My workspace."
