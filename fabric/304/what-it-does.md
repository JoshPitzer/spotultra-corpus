---
plane: Fabric
spotultra_id: "304"
operation_id: Folders_CreateFolder
capability: workspaces-folders/folders/create
method: POST
path: /v1/workspaces/{workspaceId}/folders
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 304 — Folders_CreateFolder

## Operation

POST `/v1/workspaces/{workspaceId}/folders` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new folder inside a Fabric workspace. Folders are a workspace-organization feature that let items be grouped into a hierarchy, and this operation is how a new grouping point is brought into existence in that hierarchy.

The caller supplies a `displayName` for the new folder, which must meet Fabric's folder name requirements. The caller can also supply a `parentFolderId` to place the new folder inside an existing folder; if `parentFolderId` is omitted or null, the new folder is created directly under the workspace itself, at the top of the hierarchy. This is part of a Preview release, so its shape and behavior may still change and it is described by Microsoft as not recommended for production use.

## What it returns or changes

Changes tenant state: a new folder resource is created inside the named workspace. The 201 Created response returns the new folder's properties — `id`, `displayName`, `workspaceId`, and `parentFolderId` (present only when the folder was created inside another folder rather than directly under the workspace). The optional `parentFolderId` request field determines where in the hierarchy the new folder is placed.

## Who can call it and at what scope

The effect is scoped to the single workspace named by `workspaceId` — this is not a tenant-wide action. The caller must hold the *contributor* role or higher on that workspace, and the call requires the delegated scope Workspace.ReadWrite.All. Both user identities and service principals/managed identities are supported callers.

## Limitations

Preview release: "not recommended for production use" and subject to change based on feedback. A folder name that duplicates another folder's display name, that is invalid, or that would place a subfolder beyond the maximum allowed folder depth is rejected. The specified workspace's type must support folders, and a workspace that has already reached its maximum folder count cannot accept another. Standard Fabric REST API rate limiting applies: exceeding it returns a 429 response with a `Retry-After` header.
