---
plane: Fabric
spotultra_id: "710"
operation_id: MaterializedLakeViews_CreateMlvExecutionDefinition
capability: lakehouse/materialized-lake-view-execution-definitions/create-mlv-execution-definition
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/mlvexecutiondefinitions
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---
# Fabric 710 — MaterializedLakeViews_CreateMlvExecutionDefinition

## Use this when

- You want to configure a new execution schedule for a lakehouse's materialized lake views.
- You have decided on the execution context and refresh mode to use.
