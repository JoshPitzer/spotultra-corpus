---
plane: Fabric
spotultra_id: "771"
operation_id: Staging_ListDatasourceTopics
capability: agents/data-agent/staging-list-datasource-topics
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/topics
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 771 — Staging_ListDatasourceTopics

## Use this when

- I want to see which topic files are in a datasource's draft configuration.
- I need a staging topic's file name to download, format or delete it.
- I want to check my uploads before publishing the data agent.
- I want to compare draft topics with published ones.
