---
plane: Fabric
spotultra_id: "476"
operation_id: Items_DeleteMLModel
capability: ml/ml-model/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/mlModels/{mlModelId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 476 — Items_DeleteMLModel

## 1. Cleaning up an obsolete model

A team retired an old model in favor of a newer version and wants the outdated model item removed from the workspace. Deleting it by its ID (soft delete) removes it while leaving room for recovery if needed.

## 2. Permanently purging a model for compliance

An organization needs a specific model item permanently and irrecoverably erased, for example to satisfy a data-retention requirement. Calling delete with `hardDelete=true` removes it with no possibility of recovery.

## 3. Removing a model item at the end of a project

A time-boxed project is winding down and the ML Model items it registered are no longer needed. Deleting each model item by ID clears them out of the workspace.
