---
plane: Fabric
spotultra_id: "914"
operation_id: ComputeSettings_ResizeCompute
capability: sql/sql-database/resize-compute
method: POST
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/settings/compute/resize
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 914 — ComputeSettings_ResizeCompute

## Use this when

- I want to raise a Fabric SQL database's maximum vCores before a heavy workload.
- I want to lower a SQL database's compute ceiling to limit how much capacity it can use.
- A resize failed with `StorageExceedsTargetMaxVCores` or `ComputeResizeInProgress` and I need to know what that means.
