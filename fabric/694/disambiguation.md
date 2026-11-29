---
plane: Fabric
spotultra_id: "694"
operation_id: Staging_GetDatasourceFewshot
capability: agents/data-agent/staging-get-datasource-fewshot
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/fewshots/{fewShotId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---
# Fabric 694 — Staging_GetDatasourceFewshot

## Commonly confused with

### Fabric 688 — Published_GetDatasourceFewshot

This operation reads the staging fewshot; sibling Fabric 688 reads the published fewshot of the
same data agent.

Choose Fabric 688 when: you want the published version, not the staging one.
Choose this operation when: you want the staging fewshot.

### Fabric 693 — Staging_ListDatasourceFewshots

This operation reads one staging fewshot by ID; sibling Fabric 693 lists all staging fewshots.

Choose Fabric 693 when: you want every staging fewshot.
Choose this operation when: you already have the fewshot's ID.
