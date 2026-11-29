---
plane: Fabric
spotultra_id: "472"
operation_id: Items_GetMLExperiment
capability: ml/ml-experiment/get
method: GET
path: /v1/workspaces/{workspaceId}/mlExperiments/{mlExperimentId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 472 — Items_GetMLExperiment

## Operation

GET `/v1/workspaces/{workspaceId}/mlExperiments/{mlExperimentId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the current properties of exactly one ML Experiment item, identified by its `mlExperimentId`, within a given Fabric workspace. It returns the item's own metadata — its name, description, and internal MLflow experiment identifier — rather than any list of experiments or the training runs recorded inside the experiment.

## What it returns or changes

The response is an `MLExperiment` object with the item's `id`, `displayName`, `description`, `type` (`MLExperiment`), `workspaceId`, `folderId`, any `tags`, `sensitivityLabel`, and a `properties.mlFlowExperimentId` linking it to its backing MLflow experiment. This is a read-only operation: it changes no tenant state.

## Who can call it and at what scope

The read is scoped to the single ML Experiment item identified within the given workspace. The caller must have *read* permissions for that ML experiment. The required delegated scopes are `MLExperiment.Read.All`, `MLExperiment.ReadWrite.All`, `Item.Read.All`, or `Item.ReadWrite.All`. Only the user identity is supported; service principals and managed identities are not.

## Limitations

An `ItemNotFound` error is returned if the experiment does not exist or is not visible to the caller. Rate-limited responses (429) include a `Retry-After` header. None stated beyond these.
