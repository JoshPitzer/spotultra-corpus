---
plane: Fabric
spotultra_id: "875"
operation_id: Items_ListPostgreSQLDatabases
capability: databases/postgresql-database/list-postgre-sql-databases
method: GET
path: /v1/workspaces/{workspaceId}/postgreSQLDatabases
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 875 — Items_ListPostgreSQLDatabases

## Operation

GET `/v1/workspaces/{workspaceId}/postgreSQLDatabases` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Lists the PostgreSQL database items in a Fabric workspace. By default it walks the workspace and all nested folders; `rootFolderId` starts from one folder instead, and `recursive=false` limits the result to items directly in that folder. The results are paginated.

## What it returns or changes

This is a read operation and changes nothing. The 200 response has a `value` array; each entry carries the item's `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `logicalId`, `defaultIdentity` and `sensitivityLabel`, plus `properties`: `databaseName`, the service-assigned name of the underlying PostgreSQL database (separate from the display name), and `serverFqdn`, the host name of its server. Clients need both to connect. When more results remain, `continuationToken` and `continuationUri` point to the next page.

## Who can call it and at what scope

Results are scoped to one workspace. The caller needs at least the *viewer* workspace role. Delegated scopes: Workspace.Read.All or Workspace.ReadWrite.All. The tenant admin switch *PostgreSQL database (preview)* must be enabled for the calling principal. Users, service principals and managed identities are all supported.

## Limitations

The PostgreSQL database item is in Preview. The API is paginated. `InvalidItemType` is a documented error. The service enforces a rate limit and returns 429 with a `Retry-After` header, in seconds, when it is exceeded.
