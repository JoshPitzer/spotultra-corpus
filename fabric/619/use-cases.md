---
plane: Fabric
spotultra_id: "619"
operation_id: Items_GetSQLDatabase
capability: sql/sql-database/get
method: GET
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 619 — Items_GetSQLDatabase

## 1. Getting a connection string for an application

A developer needs to point an application at a specific SQL database and needs its connection string. Getting the database by its ID returns the `connectionString`, `serverFqdn`, and `databaseName` needed to configure the connection.

## 2. Confirming a database's current configuration

Before making a change, someone wants to confirm a database's current description, sensitivity label, and tags. Getting the database by ID returns its full current properties for review.

## 3. Checking a database's restore window

Before deciding whether to restore a database to an earlier state, someone wants to know its available restore point range. Getting the database returns its `earliestRestorePoint` and `latestRestorePoint`, along with its backup retention period.
