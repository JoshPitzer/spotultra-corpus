---
plane: Fabric
spotultra_id: "303"
operation_id: Folders_ListFolders
capability: workspaces-folders/folders/list
method: GET
path: /v1/workspaces/{workspaceId}/folders
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 303 — Folders_ListFolders

## Operation

GET `/v1/workspaces/{workspaceId}/folders` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the folders that exist inside one Fabric workspace. Folders in Fabric are a workspace-organization feature: they let items in a workspace be grouped into a hierarchy, similar to folders in a file system, and this operation is how that hierarchy is enumerated for the caller to inspect.

By default it returns every folder in the workspace, recursively, starting from the workspace root. The caller can narrow the scope with `rootFolderId`, which treats a specific folder as the root instead of the workspace itself, and can further control depth with `recursive`, which when set to false returns only the direct children of that root rather than the full nested tree. The API supports pagination, and a caller working through a large folder hierarchy uses the returned `continuationToken` or `continuationUri` to retrieve subsequent pages.

This is part of a Preview release, so its shape and behavior may still change and it is described by Microsoft as not recommended for production use.

## What it returns or changes

Makes no change to tenant state. The response is a list of folder objects, each carrying `id`, `displayName`, `workspaceId`, and `parentFolderId` (absent or null when the folder's parent is the workspace itself rather than another folder). When more results exist than fit in one page, the response also carries `continuationToken` and `continuationUri` for retrieving the next page; these are omitted once there are no more records.

## Who can call it and at what scope

Results are scoped to a single workspace named by `workspaceId` — this is not a tenant-wide listing. The caller must hold the *viewer* role or higher on that workspace, and the call requires one of the delegated scopes Workspace.Read.All or Workspace.ReadWrite.All. Both user identities and service principals/managed identities are supported callers.

## Limitations

Preview release: "not recommended for production use" and subject to change based on feedback. Supports pagination for large result sets. Standard Fabric REST API rate limiting applies: exceeding it returns a 429 response with a `Retry-After` header.
