---
plane: Fabric
spotultra_id: "150"
operation_id: Items_GetAppBackend
capability: apps/app-backends/get
method: GET
path: /v1/workspaces/{workspaceId}/appBackends/{appBackendId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 150 — Items_GetAppBackend

## Spec source

`tools/sources/authoring/apps/actions/app-backends.json` — the operation located by `"x-spotultra-spotultra-id": "150"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apps/actions/app-backends.json` (spec record)

"Get the specified AppBackend." (`paths["/v1/workspaces/{workspaceId}/appBackends/{appBackendId}"]["get"].summary`)
"The AppBackend item is currently in preview." (`paths["/v1/workspaces/{workspaceId}/appBackends/{appBackendId}"]["get"].description`)
"Returns properties of the specified AppBackend." (`paths["/v1/workspaces/{workspaceId}/appBackends/{appBackendId}"]["get"].description`)
Permissions: "The caller must have read permissions for the AppBackend." (`paths["/v1/workspaces/{workspaceId}/appBackends/{appBackendId}"]["get"].description`)
Required Delegated Scopes: "Item.Read.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/appBackends/{appBackendId}"]["get"].description`)
URI parameters: `workspaceId` (path, required, uuid); `appBackendId` (path, required, uuid) — "The AppBackend ID." (`paths["/v1/workspaces/{workspaceId}/appBackends/{appBackendId}"]["get"].parameters[1].description`)
Responses: 200 OK returns an `AppBackend` object; 429 Too Many Requests returns an `ErrorResponse` with `Retry-After`; other status codes return "ItemNotFound - The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/appBackends/{appBackendId}"]["get"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/appbackend/items/get-app-backend

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/appBackends/{appBackendId}`.
`AppBackend` fields: `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`.
Example response: a 200 with `id` (uuid), `displayName` and `description` (strings), the always-present `type` (string item type) and `workspaceId` (uuid) for the requested item.

## Upstream change

The spec copy was brought to `appBackend/swagger.json` paths["/workspaces/{workspaceId}/appBackends/{appBackendId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
