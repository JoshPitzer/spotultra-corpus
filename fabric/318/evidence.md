---
plane: Fabric
spotultra_id: "318"
operation_id: Workspaces_GrantAdminTemporaryAccess
capability: user-access/temporary-access/grant
method: POST
path: /v1/admin/workspaces/{workspaceId}/grantAdminTemporaryAccess
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 318 — Workspaces_GrantAdminTemporaryAccess

## Spec source

`tools/sources/authoring/user-access/actions/temporary-access.json` — the operation located by `"x-spotultra-spotultra-id": "318"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/temporary-access.json` (spec record)

Grants admin temporary (24h) access to a user's 'My Workspace'. (`paths["/v1/admin/workspaces/{workspaceId}/grantAdminTemporaryAccess"]["post"].summary`)
Permissions: the caller must be a Fabric administrator or authenticate using a service principal. (`paths["/v1/admin/workspaces/{workspaceId}/grantAdminTemporaryAccess"]["post"].description`)
Required Delegated Scopes: Tenant.ReadWrite.All. (`paths["/v1/admin/workspaces/{workspaceId}/grantAdminTemporaryAccess"]["post"].description`)
Limitations: maximum 25 requests per minute. (`paths["/v1/admin/workspaces/{workspaceId}/grantAdminTemporaryAccess"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/workspaces/grant-admin-temporary-access

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/admin/workspaces/{workspaceId}/grantAdminTemporaryAccess`.
URI parameter: `workspaceId` (path, required, string uuid) — the workspace ID.
Responses: 200 OK with no body; 429 Too Many Requests (service rate limit exceeded, with `Retry-After` header) when the service rate limit is exceeded; other status codes include common error codes: EntityNotFound (the workspace ID doesn't exist or the workspace is not a 'My Workspace'), InsufficientScopes (the caller doesn't have permissions to call the API), BadRequest (access to the personal workspace has already been granted), Unauthorized (only tenant admins and service principals with tenant admin role are authorized to call the API).
