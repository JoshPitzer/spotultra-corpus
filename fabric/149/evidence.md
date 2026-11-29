---
plane: Fabric
spotultra_id: "149"
operation_id: Items_DeleteAppBackend
capability: apps/app-backends/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/appBackends/{appBackendId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 149 — Items_DeleteAppBackend

## Spec source

`tools/sources/authoring/apps/actions/app-backends.json` — the operation located by `"x-spotultra-spotultra-id": "149"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apps/actions/app-backends.json` (spec record)

"Delete the specified AppBackend." (`paths["/v1/workspaces/{workspaceId}/appBackends/{appBackendId}"]["delete"].summary`)
"The AppBackend item is currently in preview." (`paths["/v1/workspaces/{workspaceId}/appBackends/{appBackendId}"]["delete"].description`)
Permissions: "The caller must have write permissions for the AppBackend." (`paths["/v1/workspaces/{workspaceId}/appBackends/{appBackendId}"]["delete"].description`)
Required Delegated Scopes: "Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/appBackends/{appBackendId}"]["delete"].description`)
URI parameters: `workspaceId` (path, required, uuid); `appBackendId` (path, required, uuid) — "The AppBackend ID." (`paths["/v1/workspaces/{workspaceId}/appBackends/{appBackendId}"]["delete"].parameters[1].description`)
Responses: 200 OK — "Request completed successfully." (`paths["/v1/workspaces/{workspaceId}/appBackends/{appBackendId}"]["delete"].responses["200"].description`) with no response body; 429 Too Many Requests returns an `ErrorResponse` with `Retry-After`; other status codes return "ItemNotFound - The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/appBackends/{appBackendId}"]["delete"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/appbackend/items/delete-app-backend

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/appBackends/{appBackendId}`.
Example: a delete call against a specific workspace and AppBackend ID returns 200 with no body.
