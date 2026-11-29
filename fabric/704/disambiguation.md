---
plane: Fabric
spotultra_id: "704"
operation_id: Staging_Reset
capability: agents/data-agent/reset
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/reset
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---
# Fabric 704 — Staging_Reset

## Commonly confused with

### Fabric 703 — Items_PublishDataAgent

This operation discards staging changes back to the published state; sibling Fabric 703 does the
opposite, pushing staging live.

Choose Fabric 703 when: you want the draft changes to become live, not be discarded.
Choose this operation when: you want to discard draft changes and start staging fresh from what is currently published.
