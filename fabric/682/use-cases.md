---
plane: Fabric
spotultra_id: "682"
operation_id: Staging_DeleteDatasourceElement
capability: agents/data-agent/delete-datasource-element
method: DELETE
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/elements
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---
# Fabric 682 — Staging_DeleteDatasourceElement

## 1. Cleaning up a schema element after a table was dropped

After a source table is dropped from the underlying lakehouse, an author deletes the now-stale
schema element from the staging datasource's schema tree, identified by its element ID.
