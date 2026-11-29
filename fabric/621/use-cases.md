---
plane: Fabric
spotultra_id: "621"
operation_id: Items_GetSQLDatabaseDefinition
capability: sql/sql-database/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 621 — Items_GetSQLDatabaseDefinition

## 1. Exporting a database's schema for review

A database administrator wants to review a SQL database's schema outside of Fabric. Getting the database's definition in `dacpac` format returns the schema content that can be extracted and inspected.

## 2. Pulling a database's definition into a development project

A developer wants to bring an existing database's schema into a local development project. Getting the definition with `format=sqlproj` returns the schema as sqlproj-style parts suitable for that workflow.

## 3. Checking a database's definition before overriding it

Before replacing a database's schema definition, someone wants to confirm exactly what the current definition contains. Getting the database's definition retrieves its current parts and content for that comparison before an update-definition call is made.
