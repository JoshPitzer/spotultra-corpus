---
plane: Fabric
spotultra_id: "689"
operation_id: Published_GetSettings
capability: agents/data-agent/published-get-settings
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/settings
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---
# Fabric 689 — Published_GetSettings

## 1. Checking the live behavior settings of a data agent

A support engineer reads a DataAgent's published settings — such as its instructions — to
understand why it is answering questions the way it currently does in production.
