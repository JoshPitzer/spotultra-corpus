---
plane: Fabric
spotultra_id: "697"
operation_id: Staging_UpdateDatasourceElement
capability: agents/data-agent/update-datasource-element
method: PATCH
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/elements
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---
# Fabric 697 — Staging_UpdateDatasourceElement

## 1. Excluding a sensitive column from a data agent's schema

A data steward updates a specific schema element to exclude a column containing sensitive data
from the DataAgent's queryable schema, identified via `id`.
