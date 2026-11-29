---
plane: Fabric
spotultra_id: "633"
operation_id: Items_RefreshSqlEndpointMetadata
capability: sql/sql-endpoint/refresh-metadata
method: POST
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{sqlEndpointId}/refreshMetadata
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 633 — Items_RefreshSqlEndpointMetadata

## Use this when

- New tables were added to a lakehouse or warehouse and they aren't yet showing up when querying its SQL endpoint.
- Table schemas changed upstream and the SQL endpoint's metadata needs to catch up with the current structure.
- A table sync previously failed and you want to retry refreshing that SQL endpoint's tables.
- You need to force a completely clean rebuild of a SQL endpoint's tables by dropping and recreating them.
- You want to check, per table, whether the last synchronization succeeded, failed, or didn't run, along with the last successful sync time.
- You're running a scheduled maintenance job that keeps a SQL endpoint's tables in sync with their source data.
