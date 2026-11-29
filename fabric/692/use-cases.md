---
plane: Fabric
spotultra_id: "692"
operation_id: Staging_ListDatasourceElements
capability: agents/data-agent/staging-list-datasource-elements
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/elements
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---
# Fabric 692 — Staging_ListDatasourceElements

## 1. Refreshing and reviewing a draft datasource's schema

After a schema element deletion or refresh in staging, an author lists the staging schema
elements to confirm the tree now reflects the live database schema before publishing.
