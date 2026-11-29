---
plane: Fabric
spotultra_id: "472"
operation_id: Items_GetMLExperiment
capability: ml/ml-experiment/get
method: GET
path: /v1/workspaces/{workspaceId}/mlExperiments/{mlExperimentId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 472 — Items_GetMLExperiment

## 1. Confirming an experiment's details before using it

An automation script has an ML Experiment item's ID stored from an earlier step and needs to confirm its current display name and description before referencing it in a report. Getting the experiment by ID returns its up-to-date properties in one call.

## 2. Looking up the MLflow experiment ID for a training job

A training script needs the internal `mlFlowExperimentId` associated with a Fabric ML Experiment item so it can log runs to the correct MLflow experiment. Retrieving the item's properties surfaces that identifier.

## 3. Verifying an experiment still exists after a workspace reorganization

After items were moved between folders, someone wants to verify a particular ML Experiment item is still present and see which folder it now lives in. Getting the experiment by its ID confirms its existence and current `folderId`.
