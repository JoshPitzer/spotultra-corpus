---
plane: Fabric
spotultra_id: "696"
operation_id: Staging_UpdateDatasource
capability: agents/data-agent/update-datasource
method: PATCH
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---
# Fabric 696 — Staging_UpdateDatasource

## Use this when

- You are editing a staging datasource's metadata before publishing.
- You do not want the change to be live yet.
