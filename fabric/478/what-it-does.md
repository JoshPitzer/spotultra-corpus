---
plane: Fabric
spotultra_id: "478"
operation_id: Items_UpdateMLModel
capability: ml/ml-model/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mlModels/{mlModelId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 478 — Items_UpdateMLModel

## Operation

PATCH `/v1/workspaces/{workspaceId}/mlModels/{mlModelId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the properties of one specific, already-existing ML Model item, identified by its ID within a workspace. The only field this API accepts for update is `description`; the model's display name cannot be changed through this operation. It modifies the model item in place — it does not create a new item, and it does not affect any other ML Model in the workspace.

## What it returns or changes

On success this changes the `description` of the identified ML Model, and returns the updated `MLModel` object (`id`, `displayName` unchanged, new `description`, `type`, `workspaceId`, and optional `sensitivityLabel`). No other property of the model is altered by this operation.

## Who can call it and at what scope

The effect is scoped to the single ML Model identified by `mlModelId` within the workspace identified by `workspaceId`. The caller must have *read and write* permissions for that ML model. The required delegated scopes are `MLModel.ReadWrite.All` or `Item.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — no.

## Limitations

The ML Model's display name cannot be changed through this operation — only its description. A 429 response includes a `Retry-After` header. Documented error conditions include `ItemNotFound` and `InvalidRequest` (invalid update request).
