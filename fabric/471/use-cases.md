---
plane: Fabric
spotultra_id: "471"
operation_id: Items_DeleteMLExperiment
capability: ml/ml-experiment/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/mlExperiments/{mlExperimentId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 471 — Items_DeleteMLExperiment

## 1. Cleaning up an abandoned experiment

A data scientist created an ML Experiment item for a modeling approach that didn't pan out and wants it out of the workspace's item list. Deleting the experiment (soft delete by default) removes it from view while leaving room to recover it if needed.

## 2. Removing test experiments after a demo

Someone created several throwaway ML Experiment items while testing a workflow and needs to permanently clear them out so they don't clutter the workspace. Deleting each one with `hardDelete` set to true removes them irreversibly.

## 3. Decommissioning experiment containers at project end

When a machine learning project wraps up and its training-run history is no longer needed in this workspace, the team removes the ML Experiment items that tracked those runs as part of workspace cleanup.
