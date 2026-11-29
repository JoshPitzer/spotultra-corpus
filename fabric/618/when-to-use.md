---
plane: Fabric
spotultra_id: "618"
operation_id: Items_DeleteSQLDatabase
capability: sql/sql-database/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 618 — Items_DeleteSQLDatabase

## Use this when

- A SQL database is no longer needed and should be removed from the workspace.
- You want a database removed but recoverable for a period, using the default soft-delete behavior.
- You need a database permanently and immediately destroyed with no possibility of recovery, using a hard delete.
- You're cleaning up test or temporary databases that have served their purpose.
- A project is being decommissioned and its SQL database needs to be taken down along with it.
- You're removing a database that was created by mistake or with the wrong configuration.
