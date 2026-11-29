---
plane: Fabric
spotultra_id: "709"
operation_id: MaterializedLakeViews_UpdateMlvExecutionDefinition
capability: lakehouse/materialized-lake-view-execution-definitions/update-mlv-execution-definition
method: PATCH
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/mlvexecutiondefinitions/{mlvExecutionDefinitionId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---
# Fabric 709 — MaterializedLakeViews_UpdateMlvExecutionDefinition

## Commonly confused with

### Fabric 708 — MaterializedLakeViews_GetMlvExecutionDefinition

This operation changes the execution definition; sibling Fabric 708 only reads it.

Choose Fabric 708 when: you just want to see the current configuration.
Choose this operation when: you are changing the execution definition's context or refresh mode.
