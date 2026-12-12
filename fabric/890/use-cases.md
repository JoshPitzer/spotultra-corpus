---
plane: Fabric
spotultra_id: "890"
operation_id: Items_UpdatePostgreSQLDatabase
capability: databases/postgresql-database/update-postgre-sql-database
method: PATCH
path: /v1/workspaces/{workspaceId}/postgreSQLDatabases/{postgreSQLDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 890 — Items_UpdatePostgreSQLDatabase

## 1. Renaming for a naming convention

A workspace adopts the prefix `pg-`. An admin lists the PostgreSQL databases with fabric/875 and renames each with fabric/890.

## 2. Documenting purpose

A developer adds a description stating the owning team and the application that uses the database with fabric/890.

## 3. Name too long

A rename fails with `InvalidItemDisplayName`. The developer shortens the name to fit 63 UTF-16 code units, counting the emoji in it as two each, and retries.
