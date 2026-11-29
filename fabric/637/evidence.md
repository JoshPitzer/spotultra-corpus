---
plane: Fabric
spotultra_id: "637"
operation_id: Items_ListUserDataFunctions
capability: user-data-functions/user-data-function/list
method: GET
path: /v1/workspaces/{workspaceId}/userDataFunctions
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 637 — Items_ListUserDataFunctions

## Spec source

`tools/sources/authoring/user-data-functions/actions/user-data-function.json` — the operation located by `"x-spotultra-spotultra-id": "637"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-data-functions/actions/user-data-function.json` (spec record)

Permissions: the caller must have a *viewer* workspace role. (`paths["/v1/workspaces/{workspaceId}/userDataFunctions"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/userDataFunctions"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/userdatafunction/items/list-user-data-functions

Returns a list of UserDataFunctions from the specified workspace. This API supports pagination.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
URI: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/userDataFunctions`, with optional query parameters `recursive`, `rootFolderId`, `continuationToken`.
`recursive` (boolean, optional): lists items in a folder and its nested folders, or just a folder only. True lists all items in the folder and its nested folders; False lists only items in the folder. The default value is true.
`rootFolderId` (string uuid, optional): filters items based on a specific root folder; if not provided, the workspace is used as the root folder.
`continuationToken` (string, optional): a token for retrieving the next page of results.
Response 200 OK returns a `UserDataFunctions` object with `value` (array of `UserDataFunction`), and optional `continuationToken` / `continuationUri` for the next result page (removed from the response when there are no more records).
Each returned `UserDataFunction` item can carry: `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`.
429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header.
Other status codes' common error code: `InvalidItemType` — Invalid item type.
Sample response's required `value` array lists UserDataFunction items, each with `id` (uuid string), `displayName` and `description` (strings), `type` (always present), `workspaceId` (uuid string) and `sensitivityLabel` (object with `id`).

## Upstream change

The spec copy was brought to `userDataFunction/swagger.json` paths["/workspaces/{workspaceId}/userDataFunctions"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
