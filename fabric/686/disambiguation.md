---
plane: Fabric
spotultra_id: "686"
operation_id: Published_ListDatasourceElements
capability: agents/data-agent/published-list-datasource-elements
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources/{datasourceId}/elements
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---
# Fabric 686 — Published_ListDatasourceElements

## Commonly confused with

### Fabric 692 — Staging_ListDatasourceElements

This operation reads the published schema elements; sibling Fabric 692 reads the staging schema
elements of the same data agent.

Choose Fabric 692 when: you want the staging version, not the published one.
Choose this operation when: you want the published schema elements.
