---
plane: Fabric
spotultra_id: "473"
operation_id: Items_UpdateMLExperiment
capability: ml/ml-experiment/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mlExperiments/{mlExperimentId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 473 — Items_UpdateMLExperiment

## Operation

PATCH `/v1/workspaces/{workspaceId}/mlExperiments/{mlExperimentId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the metadata of one existing ML Experiment item, identified by its `mlExperimentId`, in place. It can change the item's `displayName` and/or its `description`; no other properties of the item — such as its internal MLflow experiment ID, workspace, or folder — can be changed through this operation. The item itself and its history of training runs are untouched; only the two descriptive fields are modified.

## What it returns or changes

This is a write operation: it modifies the `displayName` and/or `description` stored on the specified ML Experiment item. The response is the updated `MLExperiment` object reflecting the new values alongside the item's unchanged properties (`id`, `type`, `workspaceId`, `properties.mlFlowExperimentId`, `sensitivityLabel`). Fields omitted from the request body are left unchanged.

## Who can call it and at what scope

The effect is scoped to the single ML Experiment item identified within the given workspace. The caller must have *read and write* permissions for that ML experiment. The required delegated scopes are `MLExperiment.ReadWrite.All` or `Item.ReadWrite.All`. Only the user identity is supported; service principals and managed identities are not.

## Limitations

An `ItemNotFound` error is returned if the experiment does not exist. An `InvalidRequest` error is returned for an invalid update request, such as a display name that violates naming rules or a description exceeding 256 characters. Rate-limited responses (429) include a `Retry-After` header. None stated beyond these.
