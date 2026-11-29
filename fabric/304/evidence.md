---
plane: Fabric
spotultra_id: "304"
operation_id: Folders_CreateFolder
capability: workspaces-folders/folders/create
method: POST
path: /v1/workspaces/{workspaceId}/folders
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 304 — Folders_CreateFolder

## Spec source

`tools/sources/authoring/workspaces-folders/actions/folders.json` — the operation located by `"x-spotultra-spotultra-id": "304"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/workspaces-folders/actions/folders.json` (spec record)

"Creates a folder in the specified workspace." (`paths["/v1/workspaces/{workspaceId}/folders"]["post"].summary`)
"This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use." (`paths["/v1/workspaces/{workspaceId}/folders"]["post"].description`)
"Permissions: The caller must have *contributor* or higher workspace role." (`paths["/v1/workspaces/{workspaceId}/folders"]["post"].description`)
"Required Delegated Scopes: Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/folders"]["post"].description`)
Request body `CreateFolderRequest`: `displayName` (required, string) — "The folder display name. The name must meet Folder name requirements" (`definitions["platform.CreateFolderRequest"].properties.displayName.description`); `parentFolderId` (optional, uuid) — "The parent folder ID. If not specified or null, the folder is created with the workspace as its parent folder." (`definitions["platform.CreateFolderRequest"].properties.parentFolderId.description`)
429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header. Other status codes: "FolderDisplayNameAlreadyInUse - Folder display name is already used." (`paths["/v1/workspaces/{workspaceId}/folders"]["post"].responses.default.description`); "FolderNotFound - The requested folder was not found in the workspace." (`paths["/v1/workspaces/{workspaceId}/folders"]["post"].responses.default.description`); "InvalidFolderDisplayName - The provided folder display name is invalid." (`paths["/v1/workspaces/{workspaceId}/folders"]["post"].responses.default.description`); "FolderDepthOutOfRange - The parent folder has achieved max depth, can't create a new subfolder." (`paths["/v1/workspaces/{workspaceId}/folders"]["post"].responses.default.description`); "WorkspaceNotSupported - The specified workspace type doesn't support Folder" (`paths["/v1/workspaces/{workspaceId}/folders"]["post"].responses.default.description`); "TooManyFolders - The specified workspace has reached the max count of folders, can't create any more." (`paths["/v1/workspaces/{workspaceId}/folders"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/folders/create-folder

Supported Microsoft Entra identities: user, service principal and managed identity.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/folders`
URI parameters: `workspaceId` (path, required, uuid).
Sample request: a JSON body with the required string `displayName` and the optional uuid string `parentFolderId`; a second example omits `parentFolderId` and the folder is created at the workspace root.
201 Created returns a `Folder` object with `id`, `displayName`, `workspaceId`, and `parentFolderId` (present only when a parent folder other than the workspace was set).

## Notes

This POST creates a new folder resource in tenant state.
