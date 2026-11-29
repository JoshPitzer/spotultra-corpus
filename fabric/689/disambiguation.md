---
plane: Fabric
spotultra_id: "689"
operation_id: Published_GetSettings
capability: agents/data-agent/published-get-settings
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/settings
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---
# Fabric 689 — Published_GetSettings

## Commonly confused with

### Fabric 695 — Staging_GetSettings

This operation reads the published settings; sibling Fabric 695 reads the staging settings of
the same data agent.

Choose Fabric 695 when: you want the staging version, not the published one.
Choose this operation when: you want the published settings.
