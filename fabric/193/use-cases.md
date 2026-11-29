---
plane: Fabric
spotultra_id: "193"
operation_id: Items_GetDataBuildToolJob
capability: data-factory/data-build-tool-job/get
method: GET
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 193 — Items_GetDataBuildToolJob

## 1. Confirming a dbt job's details before an update

Before renaming or redescribing a DataBuildToolJob, an engineer wants to see its current display name and description. They call this operation with the item's ID to fetch its current properties as a baseline.

## 2. Checking a job's OneLake location

A data analyst needs the OneLake root path of a specific dbt job to reference its output in a downstream process. They already know the item's ID and call this operation to retrieve `properties.oneLakeRootPath`.

## 3. Verifying an item still exists

An automated process that previously recorded a DataBuildToolJob's ID wants to confirm the item hasn't been deleted before proceeding. Calling this operation with that ID either returns the current properties or fails with ItemNotFound.
