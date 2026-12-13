---
plane: Fabric
spotultra_id: "876"
operation_id: Items_GetPostgreSQLDatabase
capability: databases/postgresql-database/get-postgre-sql-database
method: GET
path: /v1/workspaces/{workspaceId}/postgreSQLDatabases/{postgreSQLDatabaseId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 876 — Items_GetPostgreSQLDatabase

## 1. Connecting a client

A developer reads the database with fabric/876 and uses `properties.serverFqdn` as the host and `properties.databaseName` as the database name in their PostgreSQL client.

## 2. Checking after creation

fabric/902 returned 202; once fabric/91 reports success, a script reads the new item with fabric/876 to get its connection properties.

## 3. Confirming a rename

After changing the display name with fabric/890, an admin reads the item with fabric/876 to confirm the new name and description.
