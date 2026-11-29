---
plane: Fabric
spotultra_id: "702"
operation_id: Staging_DeleteAllDatasourceFewshots
capability: agents/data-agent/delete-all-datasource-fewshots
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/fewshots/deleteAll
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---
# Fabric 702 — Staging_DeleteAllDatasourceFewshots

## Commonly confused with

### Fabric 683 — Staging_DeleteDatasourceFewshot

This operation removes every staging fewshot for a datasource at once; sibling Fabric 683
removes exactly one.

Choose Fabric 683 when: you only want to remove one specific fewshot.
Choose this operation when: you want to clear all fewshots for the datasource in one call.
