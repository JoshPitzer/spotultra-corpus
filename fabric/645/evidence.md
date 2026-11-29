---
plane: Fabric
spotultra_id: "645"
operation_id: Items_ListVariableLibraries
capability: variable-libraries/variable-library/list
method: GET
path: /v1/workspaces/{workspaceId}/variableLibraries
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 645 — Items_ListVariableLibraries

## Spec source

`tools/sources/authoring/variable-libraries/actions/variable-library.json` — the operation located by `"x-spotultra-spotultra-id": "645"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/variable-libraries/actions/variable-library.json` (spec record)

Permissions: the caller must have a viewer workspace role. (`paths["/v1/workspaces/{workspaceId}/variableLibraries"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/variableLibraries"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/variablelibrary/items/list-variable-libraries

Returns a list of variable libraries from the specified workspace. This API supports pagination.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/variableLibraries`, with optional query parameters `recursive`, `rootFolderId`, and `continuationToken`.
URI parameters: `workspaceId` (path, required, uuid) identifies the workspace; `recursive` (query, optional, boolean, default true) controls folder depth — true returns the folder's items together with those of all its nested folders, false returns only the items directly in the folder; `rootFolderId` (query, optional, uuid) limits results to one root folder, and without it the workspace serves as root; `continuationToken` (query, optional, string) carries the paging token for fetching the following page.
Response 200 OK returns a `VariableLibraries` object containing: `value` (array of `VariableLibrary`), plus pagination fields `continuationToken` and `continuationUri` for retrieving further pages when present.
Each `VariableLibrary` in the response includes: `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`, and `properties` (with `activeValueSetName`, the library's current active value set).
Responses: 429 Too Many Requests — the service rate limit was exceeded, with a `Retry-After` header; other status codes carry an ErrorResponse, with common error code `InvalidItemType`.

## Upstream change

The spec copy was brought to `variableLibrary/swagger.json` paths["/workspaces/{workspaceId}/variableLibraries"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
