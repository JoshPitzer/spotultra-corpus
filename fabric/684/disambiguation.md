---
plane: Fabric
spotultra_id: "684"
operation_id: Published_ListDatasources
capability: agents/data-agent/published-list-datasources
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---
# Fabric 684 — Published_ListDatasources

## Commonly confused with

### Fabric 690 — Staging_ListDatasources

This operation reads the published list of datasources; sibling Fabric 690 reads the staging
list of datasources of the same data agent.

Choose Fabric 690 when: you want the staging version, not the published one.
Choose this operation when: you want the published list of datasources.
