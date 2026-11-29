---
plane: Fabric
spotultra_id: "706"
operation_id: MaterializedLakeViews_DeleteMlvExecutionDefinition
capability: lakehouse/materialized-lake-view-execution-definitions/delete-mlv-execution-definition
method: DELETE
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/mlvexecutiondefinitions/{mlvExecutionDefinitionId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---
# Fabric 706 — MaterializedLakeViews_DeleteMlvExecutionDefinition

## 1. Removing an execution definition for a retired materialized view

An engineer removes a lakehouse's materialized lake view execution definition after the
underlying materialized view is no longer needed, so it stops being scheduled or triggered.
