---
plane: Fabric
spotultra_id: "621"
operation_id: Items_GetSQLDatabaseDefinition
capability: sql/sql-database/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 621 — Items_GetSQLDatabaseDefinition

## Use this when

- You need the actual schema content of a SQL database, not just its basic properties.
- You want to export a database's definition as a dacpac to review or archive it.
- You need a database's definition in sqlproj format to bring into a development project.
- You're preparing to compare one database's schema definition against another's.
- You want to confirm what a database's public definition currently contains before overriding it.
- You're building a process that reads a database's definition as part of a deployment pipeline.
