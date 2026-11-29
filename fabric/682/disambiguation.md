---
plane: Fabric
spotultra_id: "682"
operation_id: Staging_DeleteDatasourceElement
capability: agents/data-agent/delete-datasource-element
method: DELETE
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/elements
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---
# Fabric 682 — Staging_DeleteDatasourceElement

## Commonly confused with

### Fabric 681 — Staging_DeleteDatasource

This operation removes one schema element that is stale in a staging datasource; sibling Fabric
681 removes the entire staging datasource.

Choose Fabric 681 when: you want to remove the whole datasource, not one element.
Choose this operation when: you only want to remove one schema element that no longer exists in the live schema.
