---
plane: Fabric
spotultra_id: "858"
operation_id: Items_DeletePostgreSQLDatabase
capability: databases/postgresql-database/delete-postgre-sql-database
method: DELETE
path: /v1/workspaces/{workspaceId}/postgreSQLDatabases/{postgreSQLDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 858 — Items_DeletePostgreSQLDatabase

## Operation

DELETE `/v1/workspaces/{workspaceId}/postgreSQLDatabases/{postgreSQLDatabaseId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Deletes a PostgreSQL database item from a Fabric workspace. The deletion is immediate and permanent: the optional `hardDelete` query parameter is accepted, but `false` behaves the same as `true` for this item type.

## What it returns or changes

A successful call returns 200 with no response body; the database item and its data are gone. `ItemNotFound` is returned when the item does not exist.

## Who can call it and at what scope

The effect is scoped to one PostgreSQL database in one workspace. The caller needs write permission on the database. Required delegated scope: Item.ReadWrite.All. The tenant admin switch *PostgreSQL database (preview)* must be enabled for the calling principal. Users, service principals and managed identities are all supported.

## Limitations

The PostgreSQL database item is in Preview. There is no soft delete or restore for this item type. The definition that fabric/903 exports holds the authored schema only, not table data, so it cannot serve as a data backup. The service enforces a rate limit and returns 429 with a `Retry-After` header, in seconds, when it is exceeded.
