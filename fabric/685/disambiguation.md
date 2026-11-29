---
plane: Fabric
spotultra_id: "685"
operation_id: Published_GetDatasource
capability: agents/data-agent/published-get-datasource
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources/{datasourceId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---
# Fabric 685 — Published_GetDatasource

## Commonly confused with

### Fabric 691 — Staging_GetDatasource

This operation reads the published datasource; sibling Fabric 691 reads the staging datasource
of the same data agent.

Choose Fabric 691 when: you want the staging version, not the published one.
Choose this operation when: you want the published datasource.

### Fabric 684 — Published_ListDatasources

This operation reads one specific published datasource by ID; sibling Fabric 684 lists all
published datasources.

Choose Fabric 684 when: you want every published datasource, not one specific one.
Choose this operation when: you already know which datasource you want and have its ID.
