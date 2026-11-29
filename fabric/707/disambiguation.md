---
plane: Fabric
spotultra_id: "707"
operation_id: MaterializedLakeViews_ListMlvExecutionDefinitions
capability: lakehouse/materialized-lake-view-execution-definitions/list-mlv-execution-definitions
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/mlvexecutiondefinitions
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---
# Fabric 707 — MaterializedLakeViews_ListMlvExecutionDefinitions

## Commonly confused with

### Fabric 708 — MaterializedLakeViews_GetMlvExecutionDefinition

This operation lists every execution definition for a lakehouse; sibling Fabric 708 reads one
specific execution definition by ID.

Choose Fabric 708 when: you already know which execution definition you want.
Choose this operation when: you want every execution definition configured on the lakehouse.
