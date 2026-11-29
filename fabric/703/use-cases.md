---
plane: Fabric
spotultra_id: "703"
operation_id: Items_PublishDataAgent
capability: agents/data-agent/publish-data-agent
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/publish
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---
# Fabric 703 — Items_PublishDataAgent

## 1. Publishing reviewed draft changes to production

After reviewing and approving a set of staging changes — new datasources, updated fewshots,
revised settings — an administrator publishes the DataAgent so end users now experience the
updated configuration.
