---
plane: Fabric
spotultra_id: "696"
operation_id: Staging_UpdateDatasource
capability: agents/data-agent/update-datasource
method: PATCH
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---
# Fabric 696 — Staging_UpdateDatasource

## Commonly confused with

### Fabric 691 — Staging_GetDatasource

This operation changes a staging datasource's metadata; sibling Fabric 691 only reads it.

Choose Fabric 691 when: you just want to see the current values, not change them.
Choose this operation when: you are changing the staging datasource's metadata.
