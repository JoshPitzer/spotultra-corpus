---
plane: Fabric
spotultra_id: "890"
operation_id: Items_UpdatePostgreSQLDatabase
capability: databases/postgresql-database/update-postgre-sql-database
method: PATCH
path: /v1/workspaces/{workspaceId}/postgreSQLDatabases/{postgreSQLDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 890 — Items_UpdatePostgreSQLDatabase

## Operation

PATCH `/v1/workspaces/{workspaceId}/postgreSQLDatabases/{postgreSQLDatabaseId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Changes the display name, the description, or both, of a PostgreSQL database item. It does not touch the database's schema or data.

## What it returns or changes

Returns 200 with the updated item, including its `properties` (`databaseName` and `serverFqdn`). Documented errors are `ItemNotFound`, `InvalidRequest` and `InvalidItemDisplayName`.

## Who can call it and at what scope

The change is scoped to one PostgreSQL database in one workspace. The caller needs read and write permissions on the database. Required delegated scope: Item.ReadWrite.All. The tenant admin switch *PostgreSQL database (preview)* must be enabled for the calling principal. Users, service principals and managed identities are all supported.

## Limitations

The PostgreSQL database item is in Preview. The display name can be at most 63 UTF-16 code units, where a character outside the Basic Multilingual Plane (most emoji) counts as two; the description at most 256 characters. The `databaseName` used to connect is service-assigned and separate from the display name. The service enforces a rate limit and returns 429 with a `Retry-After` header, in seconds, when it is exceeded.
