---
plane: Fabric
spotultra_id: "710"
operation_id: MaterializedLakeViews_CreateMlvExecutionDefinition
capability: lakehouse/materialized-lake-view-execution-definitions/create-mlv-execution-definition
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/mlvexecutiondefinitions
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---
# Fabric 710 — MaterializedLakeViews_CreateMlvExecutionDefinition

## Commonly confused with

### Fabric 706 — MaterializedLakeViews_DeleteMlvExecutionDefinition

This operation adds a new execution definition; sibling Fabric 706 removes one.

Choose Fabric 706 when: you want to remove an execution definition, not add one.
Choose this operation when: you want to configure a new materialized lake view execution schedule.
