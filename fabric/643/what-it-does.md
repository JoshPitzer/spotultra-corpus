---
plane: Fabric
spotultra_id: "643"
operation_id: Items_UpdateUserDataFunctionDefinition
capability: user-data-functions/user-data-function/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 643 — Items_UpdateUserDataFunctionDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation overrides the definition of an existing User Data Function in a Fabric workspace — that is, it replaces the function's code and configuration with a new one supplied in the request. The new definition is sent as a set of parts, each with a path, a base64-encoded payload, and a payload type, mirroring how a User Data Function's code and metadata files are packaged.

Because updating a definition can take time, the operation supports long-running operations (LRO): the server can return a 202 Accepted response along with a `Location` header and an `x-ms-operation-id` header so the caller can poll for completion, plus a `Retry-After` header suggesting how long to wait before checking again. A 200 OK indicates the update completed synchronously.

Updating the definition does not affect the User Data Function's sensitivity label — that label is left untouched by this call, even though the function's code and structure change.

## What it returns or changes

On success, the User Data Function's code and definition parts in the target workspace are overwritten with the parts supplied in the request body. There is no response body on success (200) beyond confirmation; a 202 response includes operation-tracking headers only.

The optional `updateMetadata` query parameter controls whether the item's display metadata is also refreshed: when set to true and a `.platform` file is included among the supplied definition parts, the item's metadata (such as its display name) is updated from that file's contents. If omitted or false, only the function's code/definition parts are replaced.

## Who can call it and at what scope

Effects are scoped to the single User Data Function identified by `workspaceId` and `userDataFunctionId` — this call does not affect other functions or other workspaces. The caller must have read and write permissions for that specific User Data Function. The required delegated scope is `Item.ReadWrite.All`. Among Microsoft Entra identities, this API supports the User identity; service principals and managed identities are not supported.

## Limitations

The service enforces a rate limit; when exceeded, the API returns 429 with a `Retry-After` header indicating how long to wait before retrying. Service principals and managed identities cannot call this operation — only user identities are supported. Common error conditions include `OperationNotSupportedForItem` (the operation isn't supported for the requested item) and `CorruptedPayload` (the provided payload is corrupted).
