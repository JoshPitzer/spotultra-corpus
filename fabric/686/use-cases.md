---
plane: Fabric
spotultra_id: "686"
operation_id: Published_ListDatasourceElements
capability: agents/data-agent/published-list-datasource-elements
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources/{datasourceId}/elements
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---
# Fabric 686 — Published_ListDatasourceElements

## 1. Browsing a published datasource's schema tree

A data steward browses the schema elements of a published datasource level by level, using
`rootId` to descend into a specific table, to see exactly which columns the DataAgent can
reference.
