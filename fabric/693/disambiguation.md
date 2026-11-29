---
plane: Fabric
spotultra_id: "693"
operation_id: Staging_ListDatasourceFewshots
capability: agents/data-agent/staging-list-datasource-fewshots
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/fewshots
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---
# Fabric 693 — Staging_ListDatasourceFewshots

## Commonly confused with

### Fabric 687 — Published_ListDatasourceFewshots

This operation reads the staging list of fewshots; sibling Fabric 687 reads the published list
of fewshots of the same data agent.

Choose Fabric 687 when: you want the published version, not the staging one.
Choose this operation when: you want the staging list of fewshots.
