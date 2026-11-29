---
plane: Fabric
spotultra_id: "305"
operation_id: Folders_DeleteFolder
capability: workspaces-folders/folders/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/folders/{folderId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 305 — Folders_DeleteFolder

## Operation

DELETE `/v1/workspaces/{workspaceId}/folders/{folderId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation permanently deletes one existing folder inside a Fabric workspace, identified by its `folderId`. It removes the folder itself from the workspace's folder hierarchy.

The operation only succeeds if the folder is empty. A folder containing any items or any nested subfolders cannot be deleted through this call — the request is rejected with a FolderNotEmpty error until those contents are removed or relocated elsewhere. This is part of a Preview release, so its shape and behavior may still change and it is described by Microsoft as not recommended for production use.

## What it returns or changes

Changes tenant state: the named folder is permanently removed from the workspace. The 200 OK response carries no response body — there is nothing further to retrieve about a folder that no longer exists.

## Who can call it and at what scope

The effect is scoped to the single folder named by `folderId` within the single workspace named by `workspaceId` — this is not a tenant-wide action. The caller must hold the *contributor* role or higher on that workspace, and the call requires the delegated scope Workspace.ReadWrite.All. Both user identities and service principals/managed identities are supported callers.

## Limitations

Supported only for an empty folder: "Deleting a folder with any items or nested folders inside is not allowed, and returns a FolderNotEmpty error response." Preview release: "not recommended for production use" and subject to change based on feedback. Standard Fabric REST API rate limiting applies: exceeding it returns a 429 response with a `Retry-After` header.
