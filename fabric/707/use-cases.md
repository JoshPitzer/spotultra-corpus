---
plane: Fabric
spotultra_id: "707"
operation_id: MaterializedLakeViews_ListMlvExecutionDefinitions
capability: lakehouse/materialized-lake-view-execution-definitions/list-mlv-execution-definitions
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/mlvexecutiondefinitions
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---
# Fabric 707 — MaterializedLakeViews_ListMlvExecutionDefinitions

## 1. Auditing a lakehouse's materialized-view execution schedules

A data engineer lists all execution definitions on a lakehouse to review how frequently each
materialized lake view is being refreshed.
