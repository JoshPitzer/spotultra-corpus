---
plane: Fabric
spotultra_id: "902"
operation_id: Items_CreatePostgreSQLDatabase
capability: databases/postgresql-database/create-postgre-sql-database
method: POST
path: /v1/workspaces/{workspaceId}/postgreSQLDatabases
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 902 — Items_CreatePostgreSQLDatabase

## 1. Empty database

A developer creates a PostgreSQL database with only `displayName` through fabric/902, follows the 202 with fabric/91, and reads `serverFqdn` and `databaseName` with fabric/876 to connect.

## 2. Promoting a schema

A release script exports the schema from the development database with fabric/903 and creates a database in the test workspace with that `definition` through fabric/902.

## 3. Name already used

fabric/902 fails with `ItemDisplayNameAlreadyInUse`. The script lists the workspace's PostgreSQL databases with fabric/875, sees the name is taken, and retries with a suffixed name.
