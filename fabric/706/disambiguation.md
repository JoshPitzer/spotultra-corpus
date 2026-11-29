---
plane: Fabric
spotultra_id: "706"
operation_id: MaterializedLakeViews_DeleteMlvExecutionDefinition
capability: lakehouse/materialized-lake-view-execution-definitions/delete-mlv-execution-definition
method: DELETE
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/mlvexecutiondefinitions/{mlvExecutionDefinitionId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---
# Fabric 706 — MaterializedLakeViews_DeleteMlvExecutionDefinition

## Commonly confused with

### Fabric 710 — MaterializedLakeViews_CreateMlvExecutionDefinition

This operation removes an execution definition; sibling Fabric 710 creates one.

Choose Fabric 710 when: you want to add a new execution definition, not remove one.
Choose this operation when: you want to remove an existing execution definition.

### Fabric 708 — MaterializedLakeViews_GetMlvExecutionDefinition

This operation removes the execution definition; sibling Fabric 708 only reads it.

Choose Fabric 708 when: you just want to look at it, not remove it.
Choose this operation when: you have decided to remove the execution definition.
