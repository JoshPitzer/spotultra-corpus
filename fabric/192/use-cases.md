---
plane: Fabric
spotultra_id: "192"
operation_id: Items_DeleteDataBuildToolJob
capability: data-factory/data-build-tool-job/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 192 — Items_DeleteDataBuildToolJob

## 1. Cleaning up a retired dbt job

A team has replaced an old dbt job with a new one and no longer needs the original DataBuildToolJob item cluttering the workspace. They call this operation with the old item's ID to remove it permanently.

## 2. Removing a mistakenly created job

An engineer created a DataBuildToolJob with the wrong configuration and, rather than fixing it, wants to start over cleanly. They delete the mistaken item so a fresh one can be created in its place.

## 3. Decommissioning a data pipeline

When a data pipeline that relied on a particular dbt job is being shut down, the workspace owner deletes the associated DataBuildToolJob as part of removing all of that pipeline's Fabric items.
