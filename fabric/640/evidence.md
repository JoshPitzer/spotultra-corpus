---
plane: Fabric
spotultra_id: "640"
operation_id: Items_GetUserDataFunction
capability: user-data-functions/user-data-function/get
method: GET
path: /v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 640 — Items_GetUserDataFunction

## Spec source

`tools/sources/authoring/user-data-functions/actions/user-data-function.json` — the operation located by `"x-spotultra-spotultra-id": "640"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-data-functions/actions/user-data-function.json` (spec record)

Returns properties of the specified UserDataFunction. (`paths["/v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}"]["get"].summary`)
Permissions: the caller must have *read* permissions for the UserDataFunction. (`paths["/v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}"]["get"].description`)
Required Delegated Scopes: Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/userdatafunction/items/get-user-data-function

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
URI: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}`.
URI parameters: `workspaceId` (path, required, string uuid) — the workspace ID; `userDataFunctionId` (path, required, string uuid) — the UserDataFunction ID.
Response 200 OK returns a `UserDataFunction` object, which can carry `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`.
Sample response returns a single UserDataFunction with `id`, `displayName`, `description`, `type`, `workspaceId`, `sensitivityLabel`.
429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header indicating how long to wait before retrying.
Other status codes' common error code: `ItemNotFound` — the requested item was not found.

## Upstream change

The spec copy was brought to `userDataFunction/swagger.json` paths["/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
