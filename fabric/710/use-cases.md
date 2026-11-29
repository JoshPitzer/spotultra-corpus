---
plane: Fabric
spotultra_id: "710"
operation_id: MaterializedLakeViews_CreateMlvExecutionDefinition
capability: lakehouse/materialized-lake-view-execution-definitions/create-mlv-execution-definition
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/mlvexecutiondefinitions
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---
# Fabric 710 — MaterializedLakeViews_CreateMlvExecutionDefinition

## 1. Setting up scheduled refresh for a new set of materialized views

After creating several materialized lake views in a lakehouse, an engineer creates an execution
definition configuring how and when they should be refreshed.
