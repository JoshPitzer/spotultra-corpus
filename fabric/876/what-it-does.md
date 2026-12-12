---
plane: Fabric
spotultra_id: "876"
operation_id: Items_GetPostgreSQLDatabase
capability: databases/postgresql-database/get-postgre-sql-database
method: GET
path: /v1/workspaces/{workspaceId}/postgreSQLDatabases/{postgreSQLDatabaseId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 876 — Items_GetPostgreSQLDatabase

## Operation

GET `/v1/workspaces/{workspaceId}/postgreSQLDatabases/{postgreSQLDatabaseId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns the properties of one PostgreSQL database item in a Fabric workspace, including the server host name and database name a client needs to connect to it.

## What it returns or changes

This is a read operation and changes nothing. The 200 response carries the item's `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `logicalId`, `defaultIdentity` and `sensitivityLabel`, plus `properties`: `databaseName`, the service-assigned name of the underlying PostgreSQL database (separate from the display name), and `serverFqdn`, the host name of its server. Clients need both to connect. `ItemNotFound` is returned when the item does not exist.

## Who can call it and at what scope

The call is scoped to one PostgreSQL database in one workspace. The caller needs read permission on the database. Delegated scopes: Item.Read.All or Item.ReadWrite.All. The tenant admin switch *PostgreSQL database (preview)* must be enabled for the calling principal. Users, service principals and managed identities are all supported.

## Limitations

The PostgreSQL database item is in Preview. The response gives the connection details, not credentials or the schema; the schema comes from fabric/903. The service enforces a rate limit and returns 429 with a `Retry-After` header, in seconds, when it is exceeded.
