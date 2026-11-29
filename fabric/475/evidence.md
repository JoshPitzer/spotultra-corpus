---
plane: Fabric
spotultra_id: "475"
operation_id: Items_CreateMLModel
capability: ml/ml-model/create
method: POST
path: /v1/workspaces/{workspaceId}/mlModels
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 475 — Items_CreateMLModel

## Spec source

`tools/sources/authoring/ml/actions/ml-model.json` — the operation located by `"x-spotultra-spotultra-id": "475"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/ml/actions/ml-model.json` (spec record)

"This API does not support create an machine learning model with definition." (`paths["/v1/workspaces/{workspaceId}/mlModels"]["post"].description`)
Permissions: the caller must have a *contributor* workspace role. (`paths["/v1/workspaces/{workspaceId}/mlModels"]["post"].description`)
Limitations: "To create a machine learning model the workspace must be on a supported Fabric capacity." (`paths["/v1/workspaces/{workspaceId}/mlModels"]["post"].description`)
Request body `CreateMLModelRequest`: `displayName` (required) — "The machine learning model display name. The display name must follow naming rules according to item type." (`definitions["mlModel.CreateMLModelRequest"].properties.displayName.description`); `description` (optional, max 256 characters); `folderId` (optional, uuid) — "If not specified or null, the machine learning model is created with the workspace as its folder." (`definitions["mlModel.CreateMLModelRequest"].properties.folderId.description`); `sensitivityLabelSettings` (optional).
Responses: 201 Created returns the new `MLModel`. 202 Accepted — "Request accepted, machine learning model provisioning in progress," (`paths["/v1/workspaces/{workspaceId}/mlModels"]["post"].responses["202"].description`) with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation. 429 Too Many Requests returns a `Retry-After` header. Other status codes: `InvalidItemType`, `ItemDisplayNameAlreadyInUse`, `CorruptedPayload`, `WorkspaceItemsLimitExceeded`.

### https://learn.microsoft.com/en-us/rest/api/fabric/mlmodel/items/create-ml-model

Creates a machine learning model in the specified workspace. This API supports long running operations (LRO).
Required Delegated Scopes: `MLModel.ReadWrite.All` or `Item.ReadWrite.All`.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mlModels`.
URI parameters: `workspaceId` (path, required, uuid).
Sample request supplies only `displayName` and `description`; sample response (201) returns the created `MLModel` with its assigned `id`.

## Upstream change

The spec copy was brought to `mlModel/swagger.json` paths["/workspaces/{workspaceId}/mlModels"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`
