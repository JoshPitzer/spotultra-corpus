---
plane: Fabric
spotultra_id: "194"
operation_id: Items_UpdateDataBuildToolJob
capability: data-factory/data-build-tool-job/update
method: PATCH
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 194 — Items_UpdateDataBuildToolJob

## 1. Renaming a dbt job after a project rebrand

A team renames their data project and wants the associated DataBuildToolJob's display name to match. They call this operation with the item's ID and a new `displayName`, leaving the description untouched.

## 2. Updating a stale description

A DataBuildToolJob's description no longer reflects what the job actually does after months of changes. An engineer calls this operation supplying just an updated `description`, without changing the display name.

## 3. Standardizing naming across dbt jobs

A workspace owner is rolling out a naming convention for all DataBuildToolJob items in the workspace. For each existing job, they call this operation with the new standardized `displayName` to bring it into line.
