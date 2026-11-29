---
plane: Fabric
spotultra_id: "698"
operation_id: Staging_UpdateDatasourceFewshot
capability: agents/data-agent/update-datasource-fewshot
method: PATCH
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/fewshots/{fewShotId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---
# Fabric 698 — Staging_UpdateDatasourceFewshot

## 1. Correcting a draft example's query

A prompt engineer updates a staging fewshot's query text after finding a syntax issue with the
original example, before it gets published.
