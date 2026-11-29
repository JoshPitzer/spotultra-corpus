---
plane: Fabric
spotultra_id: "699"
operation_id: Staging_UpdateSettings
capability: agents/data-agent/update-settings
method: PATCH
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/settings
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---
# Fabric 699 — Staging_UpdateSettings

## 1. Editing a data agent's instructions before publishing

An author updates the staging settings to refine the DataAgent's instructions, testing the
change in staging before publishing it to production.
