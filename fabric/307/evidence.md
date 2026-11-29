---
plane: Fabric
spotultra_id: "307"
operation_id: Folders_UpdateFolder
capability: workspaces-folders/folders/update
method: PATCH
path: /v1/workspaces/{workspaceId}/folders/{folderId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 307 — Folders_UpdateFolder

## Spec source

`tools/sources/authoring/workspaces-folders/actions/folders.json` — the operation located by `"x-spotultra-spotultra-id": "307"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/workspaces-folders/actions/folders.json` (spec record)

"Updates the properties of the specified folder." (`paths["/v1/workspaces/{workspaceId}/folders/{folderId}"]["patch"].summary`)
"This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use." (`paths["/v1/workspaces/{workspaceId}/folders/{folderId}"]["patch"].description`)
"Permissions: The caller must have *contributor* or higher role on the workspace." (`paths["/v1/workspaces/{workspaceId}/folders/{folderId}"]["patch"].description`)
"Required Delegated Scopes: Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/folders/{folderId}"]["patch"].description`)
Request body `UpdateFolderRequest` contains exactly one field: `displayName` (required, string) — "The folder display name. The name must meet Folder name requirements" (`definitions["platform.CreateFolderRequest"].properties.displayName.description`). No other property, including location/parent, is present in the update request body.
200 OK returns the updated `Folder` object. 429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header. Other status codes: "FolderNotFound - The requested folder was not found in the workspace." (`paths["/v1/workspaces/{workspaceId}/folders/{folderId}"]["patch"].responses.default.description`); "FolderDisplayNameAlreadyInUse - Folder display name is already used." (`paths["/v1/workspaces/{workspaceId}/folders/{folderId}"]["patch"].responses.default.description`); "InvalidFolderDisplayName - The provided folder name is invalid, such as including invalid chars." (`paths["/v1/workspaces/{workspaceId}/folders/{folderId}"]["patch"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/folders/update-folder

Supported Microsoft Entra identities: users, service principals and managed identities.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/folders/{folderId}`
URI parameters: `folderId` (path, required, uuid); `workspaceId` (path, required, uuid).
Sample request: a JSON body with only the required string `displayName`; sample response (200): a JSON object with the uuid strings `id` and `workspaceId` and the string `displayName` carrying the requested new name, with no `parentFolderId`.

## Notes

This PATCH changes the folder's display name in tenant state.

The `UpdateFolderRequest` body accepts only `displayName`. It has no field for `parentFolderId` or any other location property, so this operation cannot relocate a folder — that is handled exclusively by the dedicated Move Folder endpoint (Fabric 308). This keeps "update" (name only) and "move" (parent only) cleanly separated at the API level.
