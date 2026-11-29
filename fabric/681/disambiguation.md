---
plane: Fabric
spotultra_id: "681"
operation_id: Staging_DeleteDatasource
capability: agents/data-agent/delete-datasource
method: DELETE
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---
# Fabric 681 — Staging_DeleteDatasource

## Commonly confused with

### Fabric 700 — Staging_CreateDatasource

This operation removes a datasource from staging; sibling Fabric 700 adds one.

Choose Fabric 700 when: you want to add a datasource, not remove one.
Choose this operation when: you want to remove a staging datasource.

### Fabric 691 — Staging_GetDatasource

This operation deletes a staging datasource; sibling Fabric 691 only reads it.

Choose Fabric 691 when: you just want to look at the datasource, not remove it.
Choose this operation when: you have decided to remove the staging datasource.
