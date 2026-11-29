---
plane: Fabric
spotultra_id: "697"
operation_id: Staging_UpdateDatasourceElement
capability: agents/data-agent/update-datasource-element
method: PATCH
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/elements
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---
# Fabric 697 — Staging_UpdateDatasourceElement

## Use this when

- You are changing how a specific schema element (table or column) is configured or included.
- You have the element's `id` from a prior list call.
