---
plane: Fabric
spotultra_id: "632"
operation_id: Items_GetConnectionString
capability: sql/sql-endpoint/get-connection-string
method: GET
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{sqlEndpointId}/connectionString
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 632 — Items_GetConnectionString

## Commonly confused with

### Fabric 628 — Items_ListSQLEndpoints

This sibling lists every SQL endpoint in a workspace rather than returning the connection string for one already-known endpoint.

Choose Fabric 628 when: the ID of the SQL endpoint isn't known yet, or a full inventory of the workspace's SQL endpoints is needed.
Choose this operation when: the SQL endpoint's ID is already known and a connection string is needed to connect a client tool to it.

### Fabric 633 — Items_RefreshSqlEndpointMetadata

This sibling triggers a refresh of the tables within a SQL endpoint rather than returning any connection information.

Choose Fabric 633 when: the tables behind a SQL endpoint need to be re-synced with their source data.
Choose this operation when: the goal is only to obtain the connection string for a client tool, not to change any table state.
