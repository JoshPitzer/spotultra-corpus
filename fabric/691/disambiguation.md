---
plane: Fabric
spotultra_id: "691"
operation_id: Staging_GetDatasource
capability: agents/data-agent/staging-get-datasource
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---
# Fabric 691 — Staging_GetDatasource

## Commonly confused with

### Fabric 685 — Published_GetDatasource

This operation reads the staging datasource; sibling Fabric 685 reads the published datasource
of the same data agent.

Choose Fabric 685 when: you want the published version, not the staging one.
Choose this operation when: you want the staging datasource.

### Fabric 690 — Staging_ListDatasources

This operation reads one staging datasource by ID; sibling Fabric 690 lists all staging
datasources.

Choose Fabric 690 when: you want every staging datasource.
Choose this operation when: you already know which datasource you want.
