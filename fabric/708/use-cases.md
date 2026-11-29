---
plane: Fabric
spotultra_id: "708"
operation_id: MaterializedLakeViews_GetMlvExecutionDefinition
capability: lakehouse/materialized-lake-view-execution-definitions/get-mlv-execution-definition
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/mlvexecutiondefinitions/{mlvExecutionDefinitionId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---
# Fabric 708 — MaterializedLakeViews_GetMlvExecutionDefinition

## 1. Checking an execution definition's current schedule

Before changing an execution definition, an engineer first reads its current configuration to
confirm the exact context and mode it currently runs under.
