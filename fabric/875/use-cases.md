---
plane: Fabric
spotultra_id: "875"
operation_id: Items_ListPostgreSQLDatabases
capability: databases/postgresql-database/list-postgre-sql-databases
method: GET
path: /v1/workspaces/{workspaceId}/postgreSQLDatabases
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 875 — Items_ListPostgreSQLDatabases

## 1. Finding a database ID

A developer knows the database is called `orders-dev`. They list the workspace's PostgreSQL databases with fabric/875, match the `displayName`, and use the `id` with fabric/903 to export its schema.

## 2. Connection inventory

A platform team pages through fabric/875 in each workspace found with fabric/106 and records each database's `serverFqdn` and `databaseName` for their connection catalogue.

## 3. One folder only

An analyst passes a folder's ID as `rootFolderId` with `recursive=false` to fabric/875 to see only the PostgreSQL databases kept directly in that folder.
