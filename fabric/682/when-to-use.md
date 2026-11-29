---
plane: Fabric
spotultra_id: "682"
operation_id: Staging_DeleteDatasourceElement
capability: agents/data-agent/delete-datasource-element
method: DELETE
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/elements
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---
# Fabric 682 — Staging_DeleteDatasourceElement

## Use this when

- A source table or column was removed and its stale schema element needs cleaning up in staging.
- You have the specific schema element's ID.
