---
plane: Fabric
spotultra_id: "307"
operation_id: Folders_UpdateFolder
capability: workspaces-folders/folders/update
method: PATCH
path: /v1/workspaces/{workspaceId}/folders/{folderId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 307 — Folders_UpdateFolder

## Operation

PATCH `/v1/workspaces/{workspaceId}/folders/{folderId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the properties of one existing folder inside a Fabric workspace, identified by its `folderId`. The request body accepts a single editable property, `displayName`, so in practice this operation renames the folder; the name supplied must meet Fabric's folder name requirements.

The update request body has no field for a folder's parent or location — moving a folder to a different parent folder is handled by a separate, dedicated endpoint rather than this one. This is part of a Preview release, so its shape and behavior may still change and it is described by Microsoft as not recommended for production use.

## What it returns or changes

Changes tenant state: the named folder's `displayName` is updated to the value supplied in the request. The 200 OK response returns the folder's updated properties — `id`, `displayName`, `workspaceId`, and `parentFolderId` (when applicable) — reflecting the new name; the folder's parent and position in the hierarchy are unaffected by this call.

## Who can call it and at what scope

The effect is scoped to the single folder named by `folderId` within the single workspace named by `workspaceId` — this is not a tenant-wide action. The caller must hold the *contributor* role or higher on that workspace, and the call requires the delegated scope Workspace.ReadWrite.All. Both user identities and service principals/managed identities are supported callers.

## Limitations

Preview release: "not recommended for production use" and subject to change based on feedback. A new display name that duplicates another folder's name, or that contains invalid characters, is rejected. Standard Fabric REST API rate limiting applies: exceeding it returns a 429 response with a `Retry-After` header.
