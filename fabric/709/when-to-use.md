---
plane: Fabric
spotultra_id: "709"
operation_id: MaterializedLakeViews_UpdateMlvExecutionDefinition
capability: lakehouse/materialized-lake-view-execution-definitions/update-mlv-execution-definition
method: PATCH
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/mlvexecutiondefinitions/{mlvExecutionDefinitionId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---
# Fabric 709 — MaterializedLakeViews_UpdateMlvExecutionDefinition

## Use this when

- You are changing an existing execution definition's scope or refresh mode.
- You have the execution definition's ID from a prior list or create call.
