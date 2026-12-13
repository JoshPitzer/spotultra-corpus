---
plane: Fabric
spotultra_id: "858"
operation_id: Items_DeletePostgreSQLDatabase
capability: databases/postgresql-database/delete-postgre-sql-database
method: DELETE
path: /v1/workspaces/{workspaceId}/postgreSQLDatabases/{postgreSQLDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 858 — Items_DeletePostgreSQLDatabase

## 1. Cleaning up after a test run

A CI pipeline creates a PostgreSQL database with fabric/902 for integration tests. When the tests finish it deletes the item with fabric/858, so nothing is left behind in the test workspace.

## 2. Keeping the schema before deleting

Before deleting an unused database with fabric/858, a developer exports its schema with fabric/903 and commits the `definition.pgschema` part to source control, knowing the table data will not be kept.

## 3. Removing the right database

An admin lists the workspace's PostgreSQL databases with fabric/875, confirms the target's `serverFqdn` and `databaseName` with fabric/876, and deletes it with fabric/858.
