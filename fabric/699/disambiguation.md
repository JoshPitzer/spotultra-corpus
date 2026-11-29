---
plane: Fabric
spotultra_id: "699"
operation_id: Staging_UpdateSettings
capability: agents/data-agent/update-settings
method: PATCH
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/settings
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---
# Fabric 699 — Staging_UpdateSettings

## Commonly confused with

### Fabric 695 — Staging_GetSettings

This operation changes a DataAgent's staging settings; sibling Fabric 695 only reads them.

Choose Fabric 695 when: you just want to see the current draft settings.
Choose this operation when: you are changing the DataAgent's instructions or other settings.
