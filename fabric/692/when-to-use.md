---
plane: Fabric
spotultra_id: "692"
operation_id: Staging_ListDatasourceElements
capability: agents/data-agent/staging-list-datasource-elements
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/elements
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---
# Fabric 692 — Staging_ListDatasourceElements

## Use this when

- You want to see the draft tables or columns a staging DataAgent datasource exposes.
- You are validating schema changes before publishing.
