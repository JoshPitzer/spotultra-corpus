---
plane: Fabric
spotultra_id: "686"
operation_id: Published_ListDatasourceElements
capability: agents/data-agent/published-list-datasource-elements
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources/{datasourceId}/elements
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---
# Fabric 686 — Published_ListDatasourceElements

## Use this when

- You want to see the tables or columns a published DataAgent datasource exposes.
- You are navigating the schema tree level by level with `rootId`.
