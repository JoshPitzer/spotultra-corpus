---
plane: Fabric
spotultra_id: "903"
operation_id: Items_GetPostgreSQLDatabaseDefinition
capability: databases/postgresql-database/get-postgre-sql-database-definition
method: POST
path: /v1/workspaces/{workspaceId}/postgreSQLDatabases/{postgreSQLDatabaseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 903 — Items_GetPostgreSQLDatabaseDefinition

## 1. Schema in source control

A nightly job exports each PostgreSQL database's schema with fabric/903, decodes the `definition.pgschema` part, and commits it, so schema changes show up in history.

## 2. Edit and write back

A developer gets the definition with fabric/903, adds a column in the `pgschema` text, and applies it with fabric/904 with `options.allowTableRebuild` set to true.

## 3. Promoting to test

A release script reads the definition with fabric/903 in development and creates a new database with it in test through fabric/902.
