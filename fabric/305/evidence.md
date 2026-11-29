---
plane: Fabric
spotultra_id: "305"
operation_id: Folders_DeleteFolder
capability: workspaces-folders/folders/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/folders/{folderId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 305 — Folders_DeleteFolder

## Spec source

`tools/sources/authoring/workspaces-folders/actions/folders.json` — the operation located by `"x-spotultra-spotultra-id": "305"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/workspaces-folders/actions/folders.json` (spec record)

"Deletes the specified folder." (`paths["/v1/workspaces/{workspaceId}/folders/{folderId}"]["delete"].summary`)
"This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use." (`paths["/v1/workspaces/{workspaceId}/folders/{folderId}"]["delete"].description`)
"Permissions: The caller must have *contributor* or higher workspace role." (`paths["/v1/workspaces/{workspaceId}/folders/{folderId}"]["delete"].description`)
"Required Delegated Scopes: Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/folders/{folderId}"]["delete"].description`)
"Limitations: This API is supported only for the empty folder. Deleting a folder with any items or nested folders inside is not allowed, and returns a FolderNotEmpty error response." (`paths["/v1/workspaces/{workspaceId}/folders/{folderId}"]["delete"].description`)
200 OK: "Request completed successfully." (`paths["/v1/workspaces/{workspaceId}/folders/{folderId}"]["delete"].responses["200"].description`) — no response body. 429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header. Other status codes: "FolderNotFound - The requested folder was not found in the workspace." (`paths["/v1/workspaces/{workspaceId}/folders/{folderId}"]["delete"].responses.default.description`); "FolderNotEmpty - The requested folder was not empty." (`paths["/v1/workspaces/{workspaceId}/folders/{folderId}"]["delete"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/folders/delete-folder

Microsoft Entra identities: user, service principal and managed identity callers are all supported.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/folders/{folderId}`
URI parameters: `folderId` (path, required, uuid); `workspaceId` (path, required, uuid).

## Notes

This DELETE permanently removes the folder resource from tenant state. The operation only succeeds on an empty folder — any items or nested folders inside must be removed or relocated first, or the call fails with FolderNotEmpty.
