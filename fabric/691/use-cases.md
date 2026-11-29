---
plane: Fabric
spotultra_id: "691"
operation_id: Staging_GetDatasource
capability: agents/data-agent/staging-get-datasource
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---
# Fabric 691 — Staging_GetDatasource

## 1. Checking a datasource's draft configuration before publishing

Before publishing, an author reads the staging version of a datasource to confirm the connection
details it will publish are correct.
