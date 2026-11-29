---
plane: Fabric
spotultra_id: "702"
operation_id: Staging_DeleteAllDatasourceFewshots
capability: agents/data-agent/delete-all-datasource-fewshots
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/fewshots/deleteAll
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---
# Fabric 702 — Staging_DeleteAllDatasourceFewshots

## 1. Starting fewshot tuning over from scratch

After deciding the existing example set for a datasource is no longer representative, an author
deletes all staging fewshots for it in one call before adding a fresh set.
