---
plane: Fabric
spotultra_id: "683"
operation_id: Staging_DeleteDatasourceFewshot
capability: agents/data-agent/delete-datasource-fewshot
method: DELETE
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/fewshots/{fewShotId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---
# Fabric 683 — Staging_DeleteDatasourceFewshot

## 1. Removing an outdated example

An author removes a single staging fewshot whose example query no longer matches the current
schema, identified by its fewshot ID.
