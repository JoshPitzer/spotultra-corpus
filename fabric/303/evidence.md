---
plane: Fabric
spotultra_id: "303"
operation_id: Folders_ListFolders
capability: workspaces-folders/folders/list
method: GET
path: /v1/workspaces/{workspaceId}/folders
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 303 — Folders_ListFolders

## Spec source

`tools/sources/authoring/workspaces-folders/actions/folders.json` — the operation located by `"x-spotultra-spotultra-id": "303"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/workspaces-folders/actions/folders.json` (spec record)

"Returns a list of folders from the specified workspace." (`paths["/v1/workspaces/{workspaceId}/folders"]["get"].summary`)
"This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use." (`paths["/v1/workspaces/{workspaceId}/folders"]["get"].description`)
"This API supports pagination." (`paths["/v1/workspaces/{workspaceId}/folders"]["get"].description`)
"Permissions: The caller must have *viewer* or higher workspace role." (`paths["/v1/workspaces/{workspaceId}/folders"]["get"].description`)
"Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/folders"]["get"].description`)
URI parameters: `workspaceId` (path, required, uuid); `rootFolderId` (query, uuid) — "This parameter allows users to filter folders based on a specific root folder. If not provided, the workspace is used as the root folder." (`paths["/v1/workspaces/{workspaceId}/folders"]["get"].parameters[1].description`); `recursive` (query, boolean) — "Lists folders in a folder and its nested folders, or just a folder only. True - All folders in the folder and its nested folders are listed, False - Only folders in the folder are listed. The default value is true." (`paths["/v1/workspaces/{workspaceId}/folders"]["get"].parameters[2].description`); `continuationToken` (query, string) — "A token for retrieving the next page of results." (`paths["/v1/workspaces/{workspaceId}/folders"]["get"].parameters[3].description`)
Response `Folder` fields: `id`, `displayName`, `workspaceId`, `parentFolderId` ("If the parent folder is a workspace, `parentFolderId` is either not specified or null." (`definitions["common.Folder"].properties.parentFolderId.description`)).
Response `Folders` wrapper adds `continuationToken` and `continuationUri` — "The token for the next result set batch. If there are no more records, it's removed from the response." (`definitions["common.PaginatedResponse"].properties.continuationToken.description`)
200 OK returns a `Folders` object. 429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header. Other status codes: "FolderNotFound - Could not find the requested folder." (`paths["/v1/workspaces/{workspaceId}/folders"]["get"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/folders/list-folders

Supported Microsoft Entra identities: users, service principals and managed identities.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/folders`, with optional query parameters `rootFolderId`, `recursive`, `continuationToken`.

## Notes

This is a GET that only reads and returns folder data, with no state change.
