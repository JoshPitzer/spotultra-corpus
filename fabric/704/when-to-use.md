---
plane: Fabric
spotultra_id: "704"
operation_id: Staging_Reset
capability: agents/data-agent/reset
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/reset
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---
# Fabric 704 — Staging_Reset

## Use this when

- You want to discard all draft changes and start over from the published configuration.
- Staging has diverged in a way you no longer want.
