---
plane: Fabric
spotultra_id: "581"
operation_id: Items_CreateSemanticModel
capability: semantic-models/semantic-model/create
method: POST
path: /v1/workspaces/{workspaceId}/semanticModels
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 581 — Items_CreateSemanticModel

## Operation

POST `/v1/workspaces/{workspaceId}/semanticModels` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Creates a brand-new semantic model item inside a specified Fabric workspace, using Fabric's modern workspace-item REST API. Only `displayName` is always required, and the call supports three creation modes. The caller can supply a full semantic model `definition` — its parts (such as a TMDL or TMSL model file, base64-encoded) describe the tables, relationships, and settings the new semantic model should have; or a `creationPayload` listing up to 100 OneLake table URLs, from which the service builds a DirectLake model and infers tables and columns; or neither, to get an empty semantic model. `definition` and `creationPayload` can't be used together.

Because building a semantic model can take time, this API supports long-running operations: the service may return immediately with the created item, or it may return a 202 Accepted response while provisioning continues in the background, in which case the caller polls the operation using the returned `Location` and `x-ms-operation-id`.

## What it returns or changes

On success, creates a new `SemanticModel` item in the target workspace and changes tenant state by adding it. A 201 response returns the new item's properties (`id`, `displayName`, `description`, `type`, `workspaceId`, `sensitivityLabel`). A 202 response indicates the create is still in progress; the caller polls the operation to learn the final result. Optional request fields let the caller set a `folderId` (placing the item in a specific workspace folder rather than the workspace root) and `sensitivityLabelSettings` (applying a sensitivity label at creation time, with a strategy for what to do if the label can't be applied).

## Who can call it and at what scope

The effect is scoped to the single workspace named in the path. The caller must hold at least the *contributor* workspace role on that workspace; when using `creationPayload`, the caller also needs access to each referenced source lakehouse or data item, even in another workspace. The required delegated scope is `SemanticModel.ReadWrite.All` or `Item.ReadWrite.All`. Supported identities are Microsoft Entra users, service principals, and managed identities.

## Limitations

The caller must have an appropriate Microsoft Fabric license to create a semantic model. Documented error conditions include an already-used display name, a corrupted definition payload, an invalid item type, and exceeding the workspace's item limit. A 429 response includes a `Retry-After` header.
