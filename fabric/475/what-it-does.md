---
plane: Fabric
spotultra_id: "475"
operation_id: Items_CreateMLModel
capability: ml/ml-model/create
method: POST
path: /v1/workspaces/{workspaceId}/mlModels
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 475 — Items_CreateMLModel

## Operation

POST `/v1/workspaces/{workspaceId}/mlModels` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation registers a brand-new ML Model item in a Fabric workspace. The caller supplies a display name (required) and, optionally, a description, a target folder, and sensitivity label settings; the service creates an item of type `MLModel` in the workspace. This API explicitly does not support creating a model together with a definition — it registers the model item itself, not any packaged model artifact or definition payload.

Because provisioning a new item can take time, this operation supports long-running operations: it may return immediately with the created model (201), or accept the request and report provisioning in progress (202), giving the caller a `Location` and operation ID to poll for completion.

## What it returns or changes

On success this creates a new `MLModel` item in the target workspace, changing tenant state by adding that item. A 201 response returns the full created `MLModel` object (`id`, `displayName`, `description`, `type`, `workspaceId`, and optional `sensitivityLabel`). A 202 response indicates the model is still provisioning, with `Location` and `x-ms-operation-id` headers for tracking the long-running operation. The `folderId` field, if supplied, places the new model in a specific folder instead of the workspace root; `sensitivityLabelSettings` applies a sensitivity label to the new item at creation time.

## Who can call it and at what scope

The effect is scoped to the single workspace named by `workspaceId`. The caller must have a *contributor* workspace role on that workspace. The required delegated scopes are `MLModel.ReadWrite.All` or `Item.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — no.

## Limitations

The workspace must be on a supported Fabric capacity to create a machine learning model. This API does not support creating a model with a definition. This API supports long-running operations (LRO), so the request may return 202 while provisioning continues. A 429 response includes a `Retry-After` header. Documented error conditions include `InvalidItemType`, `ItemDisplayNameAlreadyInUse`, `CorruptedPayload`, and `WorkspaceItemsLimitExceeded`.
