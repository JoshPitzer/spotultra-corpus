---
plane: Fabric
spotultra_id: "697"
operation_id: Staging_UpdateDatasourceElement
capability: agents/data-agent/update-datasource-element
method: PATCH
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/elements
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---
# Fabric 697 — Staging_UpdateDatasourceElement

## Commonly confused with

### Fabric 682 — Staging_DeleteDatasourceElement

This operation changes a schema element's configuration (for example, whether it is included);
sibling Fabric 682 removes a stale element entirely.

Choose Fabric 682 when: the element no longer exists in the live schema and should be removed outright.
Choose this operation when: the element still exists and you are changing how it is configured, such as its inclusion or description.
