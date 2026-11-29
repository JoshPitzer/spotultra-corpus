---
plane: Fabric
spotultra_id: "616"
operation_id: Items_CreateSQLDatabase
capability: sql/sql-database/create
method: POST
path: /v1/workspaces/{workspaceId}/sqlDatabases
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 616 — Items_CreateSQLDatabase

## Use this when

- A new, empty SQL database needs to be provisioned in a workspace.
- A SQL database needs to be created and seeded with a public definition (schema) in the same call.
- You need to restore a SQL database to a point in time from an existing source database, creating a new database from that restore.
- You need to recover a database that was previously deleted by restoring it into a new database, when that restore option is available.
- You want to set the backup retention period or collation for a new database at the time it's created.
- A new database needs a sensitivity label applied as soon as it's created.
- You need a fresh SQL database placed into a specific folder within a workspace.
