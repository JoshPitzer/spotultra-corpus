---
plane: Fabric
spotultra_id: "683"
operation_id: Staging_DeleteDatasourceFewshot
capability: agents/data-agent/delete-datasource-fewshot
method: DELETE
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/fewshots/{fewShotId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---
# Fabric 683 — Staging_DeleteDatasourceFewshot

## Commonly confused with

### Fabric 702 — Staging_DeleteAllDatasourceFewshots

This operation removes one specific staging fewshot; sibling Fabric 702 removes every fewshot
for the datasource at once.

Choose Fabric 702 when: you want to clear every fewshot for the datasource.
Choose this operation when: you want to remove just one specific fewshot, not all of them.

### Fabric 701 — Staging_CreateDatasourceFewshot

This operation removes a staging fewshot; sibling Fabric 701 adds a new one.

Choose Fabric 701 when: you want to add a fewshot, not remove one.
Choose this operation when: you want to remove an existing staging fewshot.
