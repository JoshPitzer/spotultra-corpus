---
plane: Fabric
spotultra_id: "619"
operation_id: Items_GetSQLDatabase
capability: sql/sql-database/get
method: GET
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 619 — Items_GetSQLDatabase

## Operation

GET `/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the current properties of one specific SQL database, identified by its ID within its workspace. It reads a single database's details rather than enumerating every database in the workspace, and it changes nothing.

## What it returns or changes

The response is the full `SQLDatabase` object for that one item: `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, any applied `tags`, `defaultIdentity`, and `sensitivityLabel`, plus a `properties` block with `connectionString`, `databaseName`, `serverFqdn`, and — when the database supports point-in-time restore — `earliestRestorePoint`, `latestRestorePoint`, `backupRetentionDays`, and `collation`. Nothing in the tenant is changed by this call.

## Who can call it and at what scope

The result is scoped to the single database named in the path. The caller must have *read* permissions for that SQL database. The required delegated scopes are SQLDatabase.Read.All, SQLDatabase.ReadWrite.All, Item.Read.All, or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The `ItemNotFound` error code is returned if the database doesn't exist or the caller lacks visibility into it. A 429 response includes a `Retry-After` header. No other rate limit, preview, or plan restriction is stated.
