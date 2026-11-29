---
plane: Fabric
spotultra_id: "703"
operation_id: Items_PublishDataAgent
capability: agents/data-agent/publish-data-agent
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/publish
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---
# Fabric 703 — Items_PublishDataAgent

## Commonly confused with

### Fabric 704 — Staging_Reset

This operation pushes staging changes live; sibling Fabric 704 discards staging changes back to
the published state instead.

Choose Fabric 704 when: you want to discard draft changes, not make them live.
Choose this operation when: you want the current staging configuration to become the live, published configuration.
