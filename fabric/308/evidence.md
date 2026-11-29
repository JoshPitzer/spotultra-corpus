---
plane: Fabric
spotultra_id: "308"
operation_id: Folders_MoveFolder
capability: workspaces-folders/folders/move
method: POST
path: /v1/workspaces/{workspaceId}/folders/{folderId}/move
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 308 — Folders_MoveFolder

## Spec source

`tools/sources/authoring/workspaces-folders/actions/folders.json` — the operation located by `"x-spotultra-spotultra-id": "308"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/workspaces-folders/actions/folders.json` (spec record)

"Moves the specified folder within the same workspace." (`paths["/v1/workspaces/{workspaceId}/folders/{folderId}/move"]["post"].summary`)
"This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use." (`paths["/v1/workspaces/{workspaceId}/folders/{folderId}/move"]["post"].description`)
"Permissions: The caller must have *contributor* or higher role on the workspace." (`paths["/v1/workspaces/{workspaceId}/folders/{folderId}/move"]["post"].description`)
"Required Delegated Scopes: Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/folders/{folderId}/move"]["post"].description`)
Request body `MoveFolderRequest` contains exactly one field: `targetFolderId` (optional, uuid) — "The destination folder ID. If not provided, the workspace is used as the destination folder." (`definitions["platform.MoveFolderRequest"].properties.targetFolderId.description`) No other property, including display name, is present in the move request body.
200 OK returns the updated `Folder` object. 429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header. Other status codes: "FolderNotFound - Could not find the requested folder." (`paths["/v1/workspaces/{workspaceId}/folders/{folderId}/move"]["post"].responses.default.description`); "FolderDepthOutOfRange - The parent folder has achieved max depth, can't create a new subfolder." (`paths["/v1/workspaces/{workspaceId}/folders/{folderId}/move"]["post"].responses.default.description`); "InfiniteFolderHierarchyLoop - The folder can't be moved into any of its descents." (`paths["/v1/workspaces/{workspaceId}/folders/{folderId}/move"]["post"].responses.default.description`); "FolderDisplayNameAlreadyInUse - Folder display name is already used." (`paths["/v1/workspaces/{workspaceId}/folders/{folderId}/move"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/folders/move-folder

Supported Microsoft Entra identities: user, service principal and managed identity.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/folders/{folderId}/move`
URI parameters: `folderId` (path, required, uuid); `workspaceId` (path, required, uuid).
Sample request 1: a JSON body with the optional uuid string `targetFolderId`, moving the folder into another folder — response shows the folder's `parentFolderId` updated to the target, with `displayName` unchanged.
Sample request 2: an empty JSON body (no `targetFolderId`), moving a folder to the workspace root — response omits `parentFolderId` entirely, again with `displayName` unchanged.

## Notes

This POST changes the folder's parent in tenant state.

The `MoveFolderRequest` body accepts only `targetFolderId`; there is no field for `displayName` or any other general property. Both sample responses show `displayName` carried through unchanged while only `parentFolderId` changes (or is removed, when moved to the workspace root). The operation is scoped exclusively to relocating the folder within the hierarchy, not to renaming or otherwise editing it — that is Fabric 307's territory, not this operation's.
