---
plane: Fabric
spotultra_id: "690"
operation_id: Staging_ListDatasources
capability: agents/data-agent/staging-list-datasources
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---
# Fabric 690 — Staging_ListDatasources

## Commonly confused with

### Fabric 684 — Published_ListDatasources

This operation reads the staging list of datasources; sibling Fabric 684 reads the published
list of datasources of the same data agent.

Choose Fabric 684 when: you want the published version, not the staging one.
Choose this operation when: you want the staging list of datasources.
