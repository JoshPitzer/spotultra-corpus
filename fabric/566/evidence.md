---
plane: Fabric
spotultra_id: "566"
operation_id: Workspaces_RemoveAdminTemporaryAccess
capability: user-access/temporary-access/remove
method: POST
path: /v1/admin/workspaces/{workspaceId}/removeAdminTemporaryAccess
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 566 — Workspaces_RemoveAdminTemporaryAccess

## Spec source

`tools/sources/authoring/user-access/actions/temporary-access.json` — the operation located by `"x-spotultra-spotultra-id": "566"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/temporary-access.json` (spec record)

Removes admin temporary access from a user's 'My Workspace'. (`paths["/v1/admin/workspaces/{workspaceId}/removeAdminTemporaryAccess"]["post"].summary`)
Permissions: the caller must be a Fabric administrator or authenticate using a service principal. (`paths["/v1/admin/workspaces/{workspaceId}/removeAdminTemporaryAccess"]["post"].description`)
Required Delegated Scopes: Tenant.ReadWrite.All. (`paths["/v1/admin/workspaces/{workspaceId}/removeAdminTemporaryAccess"]["post"].description`)
Limitations: maximum 25 requests per minute. (`paths["/v1/admin/workspaces/{workspaceId}/removeAdminTemporaryAccess"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/workspaces/remove-admin-temporary-access

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/admin/workspaces/{workspaceId}/removeAdminTemporaryAccess`.
URI parameter: `workspaceId` (path, required, string uuid) — the workspace ID.
Responses: 200 OK with no body; 429 Too Many Requests (service rate limit exceeded, with `Retry-After` header) when the service rate limit is exceeded; other status codes include common error codes: EntityNotFound (the workspace ID doesn't exist or the workspace is not a 'My Workspace'), InsufficientScopes (the caller doesn't have permissions to call the API), BadRequest (the caller does not currently have access to the designated personal workspace), Unauthorized (only tenant admins and service principals with tenant admin role are authorized to call the API).
