---
plane: Fabric
spotultra_id: "306"
operation_id: Folders_GetFolder
capability: workspaces-folders/folders/get
method: GET
path: /v1/workspaces/{workspaceId}/folders/{folderId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 306 — Folders_GetFolder

## Operation

GET `/v1/workspaces/{workspaceId}/folders/{folderId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the properties of one specific folder inside a Fabric workspace, identified by its `folderId`. Folders are a workspace-organization feature for grouping items into a hierarchy, and this operation is the direct way to look up a single known folder rather than browsing or searching the whole collection.

The caller supplies the `workspaceId` the folder belongs to and the `folderId` of the folder itself. No other parameters are accepted or needed. This is part of a Preview release, so its shape and behavior may still change and it is described by Microsoft as not recommended for production use.

## What it returns or changes

Makes no change to tenant state. The 200 OK response returns the folder's properties: `id`, `displayName`, `workspaceId`, and `parentFolderId` (absent or null when the folder's parent is the workspace itself rather than another folder).

## Who can call it and at what scope

The result is scoped to the single folder named by `folderId` within the single workspace named by `workspaceId` — this is not a tenant-wide lookup. The caller must hold the *viewer* role or higher on that workspace, and the call requires one of the delegated scopes Workspace.Read.All or Workspace.ReadWrite.All. Both user identities and service principals/managed identities are supported callers.

## Limitations

Preview release: "not recommended for production use" and subject to change based on feedback. If the folder cannot be found in the workspace the call returns a FolderNotFound error. Standard Fabric REST API rate limiting applies: exceeding it returns a 429 response with a `Retry-After` header.
