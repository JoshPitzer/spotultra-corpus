---
plane: Fabric
spotultra_id: "700"
operation_id: Staging_CreateDatasource
capability: agents/data-agent/create-datasource
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---
# Fabric 700 — Staging_CreateDatasource

## Commonly confused with

### Fabric 681 — Staging_DeleteDatasource

This operation adds a new datasource to staging; sibling Fabric 681 removes one.

Choose Fabric 681 when: you want to remove a datasource, not add one.
Choose this operation when: you want to connect a new data source to the DataAgent.
