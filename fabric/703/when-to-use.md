---
plane: Fabric
spotultra_id: "703"
operation_id: Items_PublishDataAgent
capability: agents/data-agent/publish-data-agent
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/publish
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---
# Fabric 703 — Items_PublishDataAgent

## Use this when

- You have finished reviewing staged changes and want them to go live.
- You are promoting a DataAgent's draft configuration to production.
