---
plane: Fabric
spotultra_id: "619"
operation_id: Items_GetSQLDatabase
capability: sql/sql-database/get
method: GET
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 619 — Items_GetSQLDatabase

## Use this when

- You already know which SQL database you need and want its current details.
- You need a database's connection string to configure a client or application.
- You want to confirm a database's description, tags, or sensitivity label are what you expect.
- You need to check a database's current backup retention period or collation.
- You want to see a database's earliest and latest restore points before deciding on a restore.
- You need to verify a database's default identity setting.
