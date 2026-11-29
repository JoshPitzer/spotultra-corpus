---
plane: Fabric
spotultra_id: "701"
operation_id: Staging_CreateDatasourceFewshot
capability: agents/data-agent/create-datasource-fewshot
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/fewshots
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---
# Fabric 701 — Staging_CreateDatasourceFewshot

## 1. Adding a new example to improve query accuracy

A prompt engineer adds a new fewshot example — a sample business question and the correct query
for it — to a staging datasource to improve the DataAgent's accuracy on that kind of question.
