---
plane: Fabric
spotultra_id: "706"
operation_id: MaterializedLakeViews_DeleteMlvExecutionDefinition
capability: lakehouse/materialized-lake-view-execution-definitions/delete-mlv-execution-definition
method: DELETE
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/mlvexecutiondefinitions/{mlvExecutionDefinitionId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---
# Fabric 706 — MaterializedLakeViews_DeleteMlvExecutionDefinition

## Use this when

- You want to permanently remove a materialized lake view execution definition from a lakehouse.
- You already have its ID and have decided it should no longer run.
