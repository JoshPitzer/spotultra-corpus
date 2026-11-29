---
plane: Fabric
spotultra_id: "633"
operation_id: Items_RefreshSqlEndpointMetadata
capability: sql/sql-endpoint/refresh-metadata
method: POST
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{sqlEndpointId}/refreshMetadata
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 633 — Items_RefreshSqlEndpointMetadata

## Commonly confused with

### Fabric 628 — Items_ListSQLEndpoints

This sibling lists the SQL endpoints in a workspace rather than refreshing the tables behind one specific endpoint.

Choose Fabric 628 when: the ID of the SQL endpoint to refresh isn't known yet, or a full inventory of the workspace's SQL endpoints is needed.
Choose this operation when: the target SQL endpoint's ID is already known and its table metadata needs to be re-synced.

### Fabric 632 — Items_GetConnectionString

This sibling returns the connection string used to connect a client to a SQL endpoint; it does not change or re-sync any table data.

Choose Fabric 632 when: the goal is only to obtain a connection string for a client tool.
Choose this operation when: the goal is to re-synchronize the SQL endpoint's tables with their source data, optionally recreating them.
