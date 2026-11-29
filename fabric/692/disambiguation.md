---
plane: Fabric
spotultra_id: "692"
operation_id: Staging_ListDatasourceElements
capability: agents/data-agent/staging-list-datasource-elements
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/elements
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---
# Fabric 692 — Staging_ListDatasourceElements

## Commonly confused with

### Fabric 686 — Published_ListDatasourceElements

This operation reads the staging schema elements; sibling Fabric 686 reads the published schema
elements of the same data agent.

Choose Fabric 686 when: you want the published version, not the staging one.
Choose this operation when: you want the staging schema elements.
