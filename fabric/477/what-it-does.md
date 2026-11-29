---
plane: Fabric
spotultra_id: "477"
operation_id: Items_GetMLModel
capability: ml/ml-model/get
method: GET
path: /v1/workspaces/{workspaceId}/mlModels/{mlModelId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 477 — Items_GetMLModel

## Operation

GET `/v1/workspaces/{workspaceId}/mlModels/{mlModelId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the properties of a single, specific ML Model item, identified by its ID within a workspace. It returns the item's current state as one object; it does not list other items and does not modify anything.

## What it returns or changes

This is a read-only operation. On success it returns the `MLModel` object for the requested item, including `id`, `displayName`, `description`, `type` (`MLModel`), `workspaceId`, and optionally `folderId`, `tags`, `defaultIdentity`, and `sensitivityLabel`.

## Who can call it and at what scope

The result is scoped to the single ML Model identified by `mlModelId` within the workspace identified by `workspaceId`. The caller must have *read* permissions for that ML model. The required delegated scopes are `MLModel.Read.All`, `MLModel.ReadWrite.All`, `Item.Read.All`, or `Item.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — no.

## Limitations

A 429 response includes a `Retry-After` header. The documented error code `ItemNotFound` indicates the requested ML Model could not be found. No plan or preview restrictions are stated for this operation.
