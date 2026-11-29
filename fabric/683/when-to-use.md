---
plane: Fabric
spotultra_id: "683"
operation_id: Staging_DeleteDatasourceFewshot
capability: agents/data-agent/delete-datasource-fewshot
method: DELETE
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/fewshots/{fewShotId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---
# Fabric 683 — Staging_DeleteDatasourceFewshot

## Use this when

- You want to remove one specific example question-query pair and have its ID.
- You are not clearing every fewshot at once.
