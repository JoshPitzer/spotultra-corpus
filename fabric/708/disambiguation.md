---
plane: Fabric
spotultra_id: "708"
operation_id: MaterializedLakeViews_GetMlvExecutionDefinition
capability: lakehouse/materialized-lake-view-execution-definitions/get-mlv-execution-definition
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/mlvexecutiondefinitions/{mlvExecutionDefinitionId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---
# Fabric 708 — MaterializedLakeViews_GetMlvExecutionDefinition

## Commonly confused with

### Fabric 707 — MaterializedLakeViews_ListMlvExecutionDefinitions

This operation reads one execution definition by ID; sibling Fabric 707 lists every execution
definition on the lakehouse.

Choose Fabric 707 when: you want every execution definition, not one specific one.
Choose this operation when: you already know which execution definition you want and have its ID.
