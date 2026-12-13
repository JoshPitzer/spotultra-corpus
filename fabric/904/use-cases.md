---
plane: Fabric
spotultra_id: "904"
operation_id: Items_UpdatePostgreSQLDatabaseDefinition
capability: databases/postgresql-database/update-postgre-sql-database-definition
method: POST
path: /v1/workspaces/{workspaceId}/postgreSQLDatabases/{postgreSQLDatabaseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 904 — Items_UpdatePostgreSQLDatabaseDefinition

## 1. Deploying a schema change

A pipeline builds the `pgschema` from source control and applies it to the test database with fabric/904, `options.allowTableRebuild` true, then follows the 202 with fabric/91.

## 2. Missing consent

An update fails with `RequiredOptionsMissing`. The developer realises the schema differs from the current one, reviews which tables may be rebuilt, and resends with `allowTableRebuild` true.

## 3. Checking for drift

A script applies the schema from source control with fabric/904 and no options; when it succeeds, the database already matches, because an identical schema is a no-op.
