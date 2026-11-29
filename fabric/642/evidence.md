---
plane: Fabric
spotultra_id: "642"
operation_id: Items_GetUserDataFunctionDefinition
capability: user-data-functions/user-data-function/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 642 — Items_GetUserDataFunctionDefinition

## Spec source

`tools/sources/authoring/user-data-functions/actions/user-data-function.json` — the operation located by `"x-spotultra-spotultra-id": "642"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-data-functions/actions/user-data-function.json` (spec record)

When you get a UserDataFunction's public definition, the sensitivity label is not a part of the definition. (`paths["/v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}/getDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the UserDataFunction. (`paths["/v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}/getDefinition"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}/getDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/userdatafunction/items/get-user-data-function-definition

Returns the specified UserDataFunction public definition. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
URI: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}/getDefinition`, with optional query parameter: `POST .../getDefinition?format={format}`.
URI parameters: `workspaceId` (path, required, string uuid) identifies the workspace; `userDataFunctionId` (path, required, string uuid) identifies the UserDataFunction; `format` (query, optional, string) sets the format of the UserDataFunction's public definition. The operation has no documented request body parameter.
Response 200 OK returns a `UserDataFunctionDefinitionResponse` object containing a `definition` (`UserDataFunctionPublicDefinition`), which has `format` (string) and `parts` (array of `UserDataFunctionPublicDefinitionPart`, each with `path`, `payload`, and `payloadType`).
Response 202 Accepted: the request was accepted and the definition is still being retrieved; the `Location`, `x-ms-operation-id` and `Retry-After` headers let the caller track the long-running operation.
The sample 200 response is an object whose `definition.parts` array (always present) holds a `UserDataFunctionV1.json` part and a `.platform` part, each carrying a string `path`, a base64-encoded string `payload` and a string `payloadType`, whose documented value is `InlineBase64`.
429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header.
Other status codes' common error code: `OperationNotSupportedForItem` — operation not supported for requested item.

## Effect — non-mutating POST

This operation is a definition retrieval: it returns the definition the item already holds, and
no request member it accepts changes stored state. Its POST verb, and any long-running-operation
lifecycle it uses to deliver that answer, do not make it a write.

The captured source therefore declares `x-spotultra-effect: "read"` on this operation and the
contract carries top-level `effect: "read"`, exactly as the two inherited controls fabric/14 and
fabric/464 already do. The classification is declared per operation from that operation's own
evidence; it is never inferred from the HTTP method, and no other POST is reclassified by it.

Nothing else about this operation changes. The method, path, host, execution identity, request
members, response variants, lifecycle and pagination are all exactly as they were.
