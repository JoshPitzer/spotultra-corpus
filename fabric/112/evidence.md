---
plane: Fabric
spotultra_id: "112"
operation_id: Workspaces_GetWorkspace
capability: tenant-inventory-audit/admin-workspaces/get
method: GET
path: /v1/admin/workspaces/{workspaceId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 112 — Workspaces_GetWorkspace

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/admin-workspaces.json` — the operation located by `"x-spotultra-spotultra-id": "112"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/admin-workspaces.json` (spec record)

Returns the specified workspace. (`paths["/v1/admin/workspaces/{workspaceId}"]["get"].summary`)
This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. (`paths["/v1/admin/workspaces/{workspaceId}"]["get"].description`)
Permissions: The caller must be a Fabric administrator or authenticate using a service principal. (`paths["/v1/admin/workspaces/{workspaceId}"]["get"].description`)
Required Delegated Scopes: Tenant.Read.All or Tenant.ReadWrite.All. (`paths["/v1/admin/workspaces/{workspaceId}"]["get"].description`)
Limitations: Maximum 200 requests per hour. (`paths["/v1/admin/workspaces/{workspaceId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/workspaces/get-workspace

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/admin/workspaces/{workspaceId}`.
URI parameters: `workspaceId` (path, required, uuid) — the workspace ID.
Response 200: `Workspace` object with fields `capacityId`, `domainId`, `encryption`, `id`, `name`, `state`, `tags`, `type`.
`Encryption` fields: `keyIdentifier`, `previousKeyIdentifier`, `previousStatus`, `status`.
429 Too Many Requests: the service rate limit was exceeded; the server returns a `Retry-After` header.
Other status codes: common error codes include `EntityNotFound` — the workspace ID doesn't exist, and `InsufficientPrivileges` — the caller doesn't have permissions to call the API.
