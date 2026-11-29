---
plane: Fabric
spotultra_id: "642"
operation_id: Items_GetUserDataFunctionDefinition
capability: user-data-functions/user-data-function/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 642 — Items_GetUserDataFunctionDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the public definition — the actual code and supporting files — of one specific, already-identified User Data Function. Where getting the item (a separate operation) returns only item-level metadata, this call returns the function's real content: its code file and platform file, each as a definition part. The sensitivity label is explicitly not included as part of the returned definition.

The caller supplies the workspace ID and the User Data Function's own ID, and can optionally request a particular `format` for the returned definition. This API supports long-running operations: retrieving the definition can complete immediately or can be accepted and tracked asynchronously if it takes longer.

## What it returns or changes

On immediate completion, the response is a `UserDataFunctionDefinitionResponse` containing a `definition` object. That `definition` has a `format` and a `parts` array, where each part carries a `path`, a `payload` (base64-encoded content), and a `payloadType`. A sample response shows two parts: `UserDataFunctionV1.json` and `.platform`. If retrieval takes longer, the response is accepted (`202`) with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking completion and fetching the result once ready. The optional `format` query parameter controls the definition format returned. This call reads and returns the function's content; it does not modify the item or its code.

## Who can call it and at what scope

Results are scoped to the single named item, not tenant-wide: the operation returns the definition of only the one User Data Function identified by `userDataFunctionId` inside the one workspace identified by `workspaceId`. The caller must have *read and write* permissions for that UserDataFunction, and must hold the `Item.ReadWrite.All` delegated scope. Only the user identity is supported; service principals and managed identities are not supported for this operation.

## Limitations

This API supports long-running operations, so a request can return `202 Accepted` while retrieval is still in progress, with a `Retry-After` header indicating how long to wait. A `429 Too Many Requests` response also returns a `Retry-After` header. Common error code: `OperationNotSupportedForItem` — operation not supported for requested item. No preview/beta flags or plan restrictions are stated.
