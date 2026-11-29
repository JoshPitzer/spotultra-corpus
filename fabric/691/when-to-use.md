---
plane: Fabric
spotultra_id: "691"
operation_id: Staging_GetDatasource
capability: agents/data-agent/staging-get-datasource
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---
# Fabric 691 — Staging_GetDatasource

## Use this when

- You already have a staging datasource's ID and want its current draft details.
- You are validating a draft change before publishing.
