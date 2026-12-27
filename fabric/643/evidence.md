---
plane: Fabric
spotultra_id: "643"
operation_id: Items_UpdateUserDataFunctionDefinition
capability: user-data-functions/user-data-function/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 643 — Items_UpdateUserDataFunctionDefinition

## Spec source

`tools/sources/authoring/user-data-functions/actions/user-data-function.json` — the operation located by `"x-spotultra-spotultra-id": "643"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-data-functions/actions/user-data-function.json` (spec record)

Updating the UserDataFunction's definition does not affect its sensitivity label. (`paths["/v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}/updateDefinition"]["post"].description`)
Permissions: the caller must have read and write permissions for the UserDataFunction. (`paths["/v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}/updateDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/userdatafunction/items/update-user-data-function-definition

Overrides the definition for the specified UserDataFunction. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}/updateDefinition`, with optional query parameter `updateMetadata`.
URI parameters: `userDataFunctionId` (path, required, uuid) identifies the UserDataFunction and `workspaceId` (path, required, uuid) the workspace; `updateMetadata` (query, optional, boolean), when true and the definition includes a `.platform` file, refreshes the item's metadata from the metadata in that file.
Request body: `definition` (required, UserDataFunctionPublicDefinition) — the UserDataFunction public definition object, consisting of a `format` string and a `parts` array of definition parts (each with `path`, `payload`, and `payloadType`, e.g. `InlineBase64`).
Responses: 200 OK on success; 202 Accepted when the request was taken and the definition update is still running, with `Location`, `x-ms-operation-id` and `Retry-After` headers to track the long-running operation; 429 Too Many Requests when the service rate limit is hit, with a `Retry-After` header; any other status carries an `ErrorResponse`, common codes being `OperationNotSupportedForItem` and `CorruptedPayload`.

## Service behaviour

On 2026-12-24 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`. With `definition.format` left out, the update succeeded.
