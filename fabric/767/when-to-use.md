---
plane: Fabric
spotultra_id: "767"
operation_id: Published_ListDatasourceTopics
capability: agents/data-agent/published-list-datasource-topics
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources/{datasourceId}/topics
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 767 — Published_ListDatasourceTopics

## Use this when

- I want to know which topic files are live on a data agent's datasource.
- I need a published topic's file name to download its content.
- I want to compare the published topics with the staging topics before publishing.
- I am auditing what a published data agent has been given.
