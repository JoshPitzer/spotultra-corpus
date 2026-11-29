---
plane: Fabric
spotultra_id: "702"
operation_id: Staging_DeleteAllDatasourceFewshots
capability: agents/data-agent/delete-all-datasource-fewshots
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/fewshots/deleteAll
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---
# Fabric 702 — Staging_DeleteAllDatasourceFewshots

## Use this when

- You want to clear every fewshot for a datasource at once, not one at a time.
- You are starting the datasource's example set over.
