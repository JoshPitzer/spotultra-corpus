---
plane: Fabric
spotultra_id: "688"
operation_id: Published_GetDatasourceFewshot
capability: agents/data-agent/published-get-datasource-fewshot
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources/{datasourceId}/fewshots/{fewShotId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---
# Fabric 688 — Published_GetDatasourceFewshot

## 1. Inspecting one published example in detail

An engineer retrieves a single published fewshot by ID to inspect its exact example question and
query text after a user reports the DataAgent answering a similar question incorrectly.
