---
plane: Fabric
spotultra_id: "709"
operation_id: MaterializedLakeViews_UpdateMlvExecutionDefinition
capability: lakehouse/materialized-lake-view-execution-definitions/update-mlv-execution-definition
method: PATCH
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/mlvexecutiondefinitions/{mlvExecutionDefinitionId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---
# Fabric 709 — MaterializedLakeViews_UpdateMlvExecutionDefinition

## 1. Changing which views a refresh targets

An engineer updates an execution definition to narrow its scope to a selected set of
materialized lake views instead of all of them, reducing refresh time.
