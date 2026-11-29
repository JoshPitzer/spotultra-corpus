---
plane: Fabric
spotultra_id: "701"
operation_id: Staging_CreateDatasourceFewshot
capability: agents/data-agent/create-datasource-fewshot
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/fewshots
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---
# Fabric 701 — Staging_CreateDatasourceFewshot

## Commonly confused with

### Fabric 683 — Staging_DeleteDatasourceFewshot

This operation adds a new example; sibling Fabric 683 removes one.

Choose Fabric 683 when: you want to remove an example, not add one.
Choose this operation when: you want to teach the DataAgent a new example question-query pair.
