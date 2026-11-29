---
plane: Fabric
spotultra_id: "476"
operation_id: Items_DeleteMLModel
capability: ml/ml-model/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/mlModels/{mlModelId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 476 — Items_DeleteMLModel

## Operation

DELETE `/v1/workspaces/{workspaceId}/mlModels/{mlModelId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes one specific ML Model item, identified by its ID, from a workspace. By default the item is soft-deleted if the item type supports soft deletion; the caller can instead request a hard delete, which permanently removes the item with no recovery, by setting `hardDelete=true`.

## What it returns or changes

On success this removes (soft-deletes or, if requested, permanently deletes) the identified ML Model from the workspace, changing tenant state. The response is 200 OK with no body. The `hardDelete` query parameter, when `true`, causes a permanent, unrecoverable deletion rather than a soft delete.

## Who can call it and at what scope

The effect is scoped to the single ML Model identified by `mlModelId` within the workspace identified by `workspaceId`; it does not affect any other item. The caller must have *write* permissions for that ML model. The required delegated scopes are `MLModel.ReadWrite.All` or `Item.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — no.

## Limitations

A 429 response includes a `Retry-After` header. Documented error conditions include `ItemNotFound`, `InsufficientWorkspaceRole`, `FeatureNotAvailable` (soft deletion not available), `UnsupportedItemType` (soft deletion not supported for this item type), `TenantSwitchDisabled` (soft deletion disabled by tenant admin), `InvalidTargetItemStateForSoftDeletion`, and `InvalidParentItemStateForSoftDeletion` (the item's parent is not in an Active state).
