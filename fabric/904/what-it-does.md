---
plane: Fabric
spotultra_id: "904"
operation_id: Items_UpdatePostgreSQLDatabaseDefinition
capability: databases/postgresql-database/update-postgre-sql-database-definition
method: POST
path: /v1/workspaces/{workspaceId}/postgreSQLDatabases/{postgreSQLDatabaseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 904 — Items_UpdatePostgreSQLDatabaseDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/postgreSQLDatabases/{postgreSQLDatabaseId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Replaces the authored schema of a PostgreSQL database with a submitted `pgschema` definition. Any schema change, even a purely additive one, needs `options.allowTableRebuild` set to true; without it a schema that differs from the current one fails and nothing changes. Submitting a schema identical to the current one succeeds and changes nothing, with or without the option.

With `allowTableRebuild` true the service may alter or rebuild objects, and it does not guarantee that the change is applied atomically or that data in the affected objects is kept.

## What it returns or changes

The body needs `definition` (`format` `pgschema` and `parts`: one `definition.pgschema` part and an optional `.platform` part) and may carry `options`. With the `updateMetadata` query parameter set to true and a `.platform` part supplied, the display name and description are updated from it. The call can be long-running: it returns 200 when done, or it returns 202 with `Location`, `x-ms-operation-id` and `Retry-After` headers while the work is in progress, to be followed with fabric/91 and, for the result, fabric/92. Applying a definition does not change the sensitivity label. Documented errors are `OperationNotSupportedForItem`, `CorruptedPayload`, `RequiredOptionsMissing` and `InvalidItemDisplayName`.

## Who can call it and at what scope

The change is scoped to one PostgreSQL database in one workspace. The caller needs read and write permissions on the database. Required delegated scope: Item.ReadWrite.All. The tenant admin switch *PostgreSQL database (preview)* must be enabled for the calling principal. Users, service principals and managed identities are all supported.

## Limitations

The PostgreSQL database item is in Preview. All definition parts together must not exceed 128 MB. Because a rebuild can lose data in affected objects, export what you need first. The service enforces a rate limit and returns 429 with a `Retry-After` header, in seconds, when it is exceeded.
