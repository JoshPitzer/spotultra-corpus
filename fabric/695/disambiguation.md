---
plane: Fabric
spotultra_id: "695"
operation_id: Staging_GetSettings
capability: agents/data-agent/staging-get-settings
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/settings
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---
# Fabric 695 — Staging_GetSettings

## Commonly confused with

### Fabric 689 — Published_GetSettings

This operation reads the staging settings; sibling Fabric 689 reads the published settings of
the same data agent.

Choose Fabric 689 when: you want the published version, not the staging one.
Choose this operation when: you want the staging settings.
