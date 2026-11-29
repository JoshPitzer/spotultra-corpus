---
plane: Fabric
spotultra_id: "306"
operation_id: Folders_GetFolder
capability: workspaces-folders/folders/get
method: GET
path: /v1/workspaces/{workspaceId}/folders/{folderId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 306 — Folders_GetFolder

## Spec source

`tools/sources/authoring/workspaces-folders/actions/folders.json` — the operation located by `"x-spotultra-spotultra-id": "306"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/workspaces-folders/actions/folders.json` (spec record)

"Returns the properties of the specified folder." (`paths["/v1/workspaces/{workspaceId}/folders/{folderId}"]["get"].summary`)
"This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use." (`paths["/v1/workspaces/{workspaceId}/folders/{folderId}"]["get"].description`)
"Permissions: The caller must have *viewer* or higher role on the workspace." (`paths["/v1/workspaces/{workspaceId}/folders/{folderId}"]["get"].description`)
"Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/folders/{folderId}"]["get"].description`)
URI parameters: `folderId` (path, required, uuid) — "The folder ID." (`paths["/v1/workspaces/{workspaceId}/folders/{folderId}"]["get"].parameters[1].description`); `workspaceId` (path, required, uuid) — "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/folders/{folderId}"]["get"].parameters[0].description`)
Response `Folder` fields: `id`, `displayName`, `workspaceId`, `parentFolderId` ("If the parent folder is a workspace, `parentFolderId` is either not specified or null." (`definitions["common.Folder"].properties.parentFolderId.description`)).
429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header. Other status codes: "FolderNotFound - The requested folder was not found in the workspace." (`paths["/v1/workspaces/{workspaceId}/folders/{folderId}"]["get"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/folders/get-folder

Supported Microsoft Entra identities: users, service principals and managed identities can all call this API.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/folders/{folderId}`
Sample response (200): a JSON object with the uuid strings `id`, `workspaceId` and `parentFolderId` and the string `displayName`, all four optional in the contract.

## Notes

This is a GET that only reads and returns a single folder's data, with no state change.
