---
plane: Fabric
spotultra_id: "476"
operation_id: Items_DeleteMLModel
capability: ml/ml-model/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/mlModels/{mlModelId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 476 — Items_DeleteMLModel

## Spec source

`tools/sources/authoring/ml/actions/ml-model.json` — the operation located by `"x-spotultra-spotultra-id": "476"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/ml/actions/ml-model.json` (spec record)

Deletes the specified machine learning model. (`paths["/v1/workspaces/{workspaceId}/mlModels/{mlModelId}"]["delete"].summary`)
Permissions: the caller must have *write* permissions for the ML model. (`paths["/v1/workspaces/{workspaceId}/mlModels/{mlModelId}"]["delete"].description`)
URI parameters: `workspaceId` (path, required, uuid); `mlModelId` (path, required, uuid); `hardDelete` (query, boolean, optional) — "Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it." (`paths["/v1/workspaces/{workspaceId}/mlModels/{mlModelId}"]["delete"].parameters[2].description`)
Responses: 200 OK — "Request completed successfully" (`paths["/v1/workspaces/{workspaceId}/mlModels/{mlModelId}"]["delete"].responses["200"].description`) (no body). 429 Too Many Requests returns a `Retry-After` header. Other status codes: `ItemNotFound`, `InsufficientWorkspaceRole`, `FeatureNotAvailable`, `UnsupportedItemType`, `TenantSwitchDisabled`, `InvalidTargetItemStateForSoftDeletion`, `InvalidParentItemStateForSoftDeletion`.

### https://learn.microsoft.com/en-us/rest/api/fabric/mlmodel/items/delete-ml-model

Required Delegated Scopes: `MLModel.ReadWrite.All` or `Item.ReadWrite.All`.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mlModels/{mlModelId}`, with optional parameter `hardDelete`.
Two documented examples: a plain delete (soft delete) and a hard delete that sets the optional boolean `hardDelete` query parameter to true, both returning 200.
