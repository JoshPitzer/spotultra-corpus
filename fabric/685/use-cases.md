---
plane: Fabric
spotultra_id: "685"
operation_id: Published_GetDatasource
capability: agents/data-agent/published-get-datasource
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources/{datasourceId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---
# Fabric 685 — Published_GetDatasource

## 1. Confirming a datasource's published configuration

An engineer checks a specific published datasource's metadata to confirm it points at the
expected lakehouse before troubleshooting a DataAgent's answers.
