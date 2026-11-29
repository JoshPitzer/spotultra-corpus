---
plane: Fabric
spotultra_id: "620"
operation_id: Items_UpdateSQLDatabase
capability: sql/sql-database/update
method: PATCH
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 620 — Items_UpdateSQLDatabase

## Use this when

- A SQL database's description needs to be changed to something more accurate or useful.
- You want to document what a database is used for by updating its description text.
- A database's original description is outdated and needs refreshing.
- You need to clear or shorten a database's description to stay within the 256-character limit.
- You're standardizing descriptions across databases and need to update one in place.
