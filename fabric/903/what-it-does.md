---
plane: Fabric
spotultra_id: "903"
operation_id: Items_GetPostgreSQLDatabaseDefinition
capability: databases/postgresql-database/get-postgre-sql-database-definition
method: POST
path: /v1/workspaces/{workspaceId}/postgreSQLDatabases/{postgreSQLDatabaseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 903 — Items_GetPostgreSQLDatabaseDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/postgreSQLDatabases/{postgreSQLDatabaseId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns the authored schema of a PostgreSQL database as an item definition in the `pgschema` format, which can be saved, inspected or used to create or update another database.

The exported definition leaves out the table data, credentials, connection details, the display name, the description and the sensitivity label.

## What it returns or changes

Returns 200 with `definition`, holding `format` and `parts` (each with `path`, a Base64 `payload` and `payloadType`); the workload part is `definition.pgschema`. The optional `format` query parameter accepts `pgschema`. The call can be long-running: it returns 202 with `Location`, `x-ms-operation-id` and `Retry-After` headers while the work is in progress, to be followed with fabric/91 and, for the result, fabric/92. `OperationNotSupportedForItem` is a documented error.

## Who can call it and at what scope

The read is scoped to one PostgreSQL database in one workspace. The caller needs read and write permissions on the database (read alone is not enough). Required delegated scope: Item.ReadWrite.All. The tenant admin switch *PostgreSQL database (preview)* must be enabled for the calling principal. Users, service principals and managed identities are all supported.

## Limitations

The PostgreSQL database item is in Preview. To get the definition of a database protected by an encrypted sensitivity label, the caller needs usage rights that allow removing the label. The service enforces a rate limit and returns 429 with a `Retry-After` header, in seconds, when it is exceeded.
