---
plane: Fabric
spotultra_id: "470"
operation_id: Items_CreateMLExperiment
capability: ml/ml-experiment/create
method: POST
path: /v1/workspaces/{workspaceId}/mlExperiments
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 470 — Items_CreateMLExperiment

## Operation

POST `/v1/workspaces/{workspaceId}/mlExperiments` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new ML Experiment item in the specified Fabric workspace. An ML Experiment is a Fabric item used to track machine learning training runs; creating one provisions the item and its backing MLflow experiment so training runs can subsequently be logged against it. The caller supplies only metadata — a display name and, optionally, a description, a target folder, and sensitivity label settings — there is no "definition" payload for this item type: the spec explicitly states this API does not support creating an ML Experiment with a definition.

Because provisioning can take time, this operation supports long-running-operation (LRO) semantics: it can return immediately with the created item, or return a 202 Accepted with a `Location` and `x-ms-operation-id` to poll while the experiment is provisioned.

## What it returns or changes

On success this creates a new `MLExperiment` item in the workspace, which is new tenant state. A 201 response returns the created `MLExperiment` object, including its generated `id`, `workspaceId`, `type`, and the internal `properties.mlFlowExperimentId` assigned to it. A 202 response instead returns headers (`Location`, `x-ms-operation-id`, `Retry-After`) for tracking the in-progress creation. The `displayName` must be unique among items in the workspace of a type that would conflict, and `folderId` determines where in the workspace's folder structure the new item lands; if omitted, the item is created at the workspace root.

## Who can call it and at what scope

The effect is scoped to the workspace identified by `workspaceId`. The caller must hold at least the *contributor* workspace role on that workspace. The required delegated scopes are `MLExperiment.ReadWrite.All` or `Item.ReadWrite.All`. Only the user identity is supported; service principals and managed identities are not.

## Limitations

The workspace must be on a supported Fabric capacity to create an ML Experiment. Rate-limited responses (429) include a `Retry-After` header. Error conditions include `InvalidItemType`, `ItemDisplayNameAlreadyInUse` (a conflicting display name already exists), `CorruptedPayload`, and `WorkspaceItemsLimitExceeded` (the workspace's item limit has been reached). No definition can be supplied at creation time for this item type.
