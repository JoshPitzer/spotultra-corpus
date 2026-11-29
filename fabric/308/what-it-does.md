---
plane: Fabric
spotultra_id: "308"
operation_id: Folders_MoveFolder
capability: workspaces-folders/folders/move
method: POST
path: /v1/workspaces/{workspaceId}/folders/{folderId}/move
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 308 — Folders_MoveFolder

## Operation

POST `/v1/workspaces/{workspaceId}/folders/{folderId}/move` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation moves one existing folder to a different parent location within the same workspace, identified by its `folderId`. It relocates the folder in the workspace's folder hierarchy without deleting it or changing any of its other properties.

The request body accepts a single field, `targetFolderId`, naming the folder that should become the moved folder's new parent. If `targetFolderId` is omitted, the folder is moved to the workspace root instead of into another folder. The request body has no field for a display name or any other property — this operation changes only where the folder sits, never its name or contents. This is part of a Preview release, so its shape and behavior may still change and it is described by Microsoft as not recommended for production use.

## What it returns or changes

Changes tenant state: the named folder's `parentFolderId` is updated to the target folder (or removed, when the target is the workspace root). The 200 OK response returns the folder's updated properties — `id`, `displayName` (unchanged by this call), `workspaceId`, and the new `parentFolderId` (present only when the destination is another folder rather than the workspace root).

## Who can call it and at what scope

The effect is scoped to the single folder named by `folderId` within the single workspace named by `workspaceId` — a folder can only be moved within that same workspace, not to a different one; this is not a tenant-wide action. The caller must hold the *contributor* role or higher on that workspace, and the call requires the delegated scope Workspace.ReadWrite.All. Both user identities and service principals/managed identities are supported callers.

## Limitations

Preview release: "not recommended for production use" and subject to change based on feedback. A move that would place the folder beyond the maximum allowed folder depth, that would move a folder into one of its own descendant folders (creating a hierarchy loop), or that would collide with an existing folder's display name at the destination is rejected. Standard Fabric REST API rate limiting applies: exceeding it returns a 429 response with a `Retry-After` header.
