---
plane: Fabric
spotultra_id: "688"
operation_id: Published_GetDatasourceFewshot
capability: agents/data-agent/published-get-datasource-fewshot
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources/{datasourceId}/fewshots/{fewShotId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---
# Fabric 688 — Published_GetDatasourceFewshot

## Commonly confused with

### Fabric 694 — Staging_GetDatasourceFewshot

This operation reads the published fewshot; sibling Fabric 694 reads the staging fewshot of the
same data agent.

Choose Fabric 694 when: you want the staging version, not the published one.
Choose this operation when: you want the published fewshot.

### Fabric 687 — Published_ListDatasourceFewshots

This operation reads one specific published fewshot by ID; sibling Fabric 687 lists all
published fewshots for the datasource.

Choose Fabric 687 when: you want every published fewshot, not one specific one.
Choose this operation when: you already have the fewshot's ID.
