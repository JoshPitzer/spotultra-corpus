---
plane: Fabric
spotultra_id: "698"
operation_id: Staging_UpdateDatasourceFewshot
capability: agents/data-agent/update-datasource-fewshot
method: PATCH
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/fewshots/{fewShotId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---
# Fabric 698 — Staging_UpdateDatasourceFewshot

## Commonly confused with

### Fabric 694 — Staging_GetDatasourceFewshot

This operation changes a staging fewshot's content; sibling Fabric 694 only reads it.

Choose Fabric 694 when: you just want to see the current content, not change it.
Choose this operation when: you are editing the fewshot's example question or query.
