---
plane: Fabric
spotultra_id: "687"
operation_id: Published_ListDatasourceFewshots
capability: agents/data-agent/published-list-datasource-fewshots
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources/{datasourceId}/fewshots
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---
# Fabric 687 — Published_ListDatasourceFewshots

## 1. Reviewing the example queries a live data agent uses

A prompt engineer reviews the published fewshot examples attached to a datasource to understand
which sample questions the DataAgent has been tuned to answer well.
