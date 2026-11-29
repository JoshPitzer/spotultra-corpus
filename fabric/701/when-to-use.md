---
plane: Fabric
spotultra_id: "701"
operation_id: Staging_CreateDatasourceFewshot
capability: agents/data-agent/create-datasource-fewshot
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/fewshots
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---
# Fabric 701 — Staging_CreateDatasourceFewshot

## Use this when

- You want to teach a DataAgent a new example question-query pair.
- You are tuning the datasource's few-shot examples before publishing.
