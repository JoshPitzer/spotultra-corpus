---
plane: Fabric
spotultra_id: "201"
operation_id: Items_DeleteDataPipeline
capability: data-factory/data-pipeline/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 201 — Items_DeleteDataPipeline

## 1. Retiring an obsolete pipeline

A pipeline built for a project that has since ended is still sitting in the workspace. Deleting the data pipeline removes it from the workspace so it no longer clutters the item list.

## 2. Permanently purging a pipeline with sensitive test content

A pipeline was created during testing and contains configuration that should never be recoverable. Deleting the data pipeline with a hard delete ensures it is permanently removed and cannot be restored.

## 3. Cleaning up after a failed deployment

An automated deployment created a data pipeline that failed validation and needs to be rolled back. Deleting the data pipeline removes the partially-deployed item so the deployment can be retried cleanly.
