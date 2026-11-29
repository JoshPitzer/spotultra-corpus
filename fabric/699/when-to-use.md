---
plane: Fabric
spotultra_id: "699"
operation_id: Staging_UpdateSettings
capability: agents/data-agent/update-settings
method: PATCH
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/settings
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---
# Fabric 699 — Staging_UpdateSettings

## Use this when

- You are editing a DataAgent's instructions or other settings before publishing.
- You want to iterate in staging without affecting production.
