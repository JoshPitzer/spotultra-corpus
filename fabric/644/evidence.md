---
plane: Fabric
spotultra_id: "644"
operation_id: Workspaces_ListWorkspaceAccessDetails
capability: user-access/access-details/workspace
method: GET
path: /v1/admin/workspaces/{workspaceId}/users
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 644 — Workspaces_ListWorkspaceAccessDetails

## Spec source

`tools/sources/authoring/user-access/actions/access-details.json` — the operation located by `"x-spotultra-spotultra-id": "644"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/access-details.json` (spec record)

Returns a list of users (including groups and ServicePrincipals) that have access to the specified workspace. (`paths["/v1/admin/workspaces/{workspaceId}/users"]["get"].summary`)
Note: this API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. (`paths["/v1/admin/workspaces/{workspaceId}/users"]["get"].description`)
Permissions: the caller must be a Fabric administrator or authenticate using a service principal. (`paths["/v1/admin/workspaces/{workspaceId}/users"]["get"].description`)
Required Delegated Scopes: Tenant.Read.All or Tenant.ReadWrite.All. (`paths["/v1/admin/workspaces/{workspaceId}/users"]["get"].description`)
Limitations: Maximum 200 requests per hour. (`paths["/v1/admin/workspaces/{workspaceId}/users"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/workspaces/list-workspace-access-details

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
URI: `GET https://api.fabric.microsoft.com/v1/admin/workspaces/{workspaceId}/users`.
URI parameter: `workspaceId` (path, required, uuid) — the workspace ID.
Response 200 OK returns `WorkspaceAccessDetailsResponse`: an `accessDetails` array of `WorkspaceAccessDetails` entries, each with a `principal` (User, ServicePrincipal, Group, ServicePrincipalProfile, or EntireTenant) and `workspaceAccessDetails` (a `WorkspaceAccessDetail` with the workspace `type` — Personal, Workspace, or AdminWorkspace — and the principal's `workspaceRole`, one of Admin, Member, Contributor, or Viewer).
The sample 200 response is an object whose `accessDetails` array holds one entry per principal with access to the workspace, each pairing a `principal` object (`id`, `displayName`, `type`) with a `workspaceAccessDetails` object (`type`, `workspaceRole`); the contract marks these string members as optional rather than always present.
Common error codes: `EntityNotFound` — Workspace ID doesn't exist; `InsufficientPrivileges` — the caller doesn't have permissions to call the API.
429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header.
