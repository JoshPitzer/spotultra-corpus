---
plane: Fabric
spotultra_id: "687"
operation_id: Published_ListDatasourceFewshots
capability: agents/data-agent/published-list-datasource-fewshots
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources/{datasourceId}/fewshots
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---
# Fabric 687 — Published_ListDatasourceFewshots

## Commonly confused with

### Fabric 693 — Staging_ListDatasourceFewshots

This operation reads the published list of fewshots; sibling Fabric 693 reads the staging list
of fewshots of the same data agent.

Choose Fabric 693 when: you want the staging version, not the published one.
Choose this operation when: you want the published list of fewshots.
