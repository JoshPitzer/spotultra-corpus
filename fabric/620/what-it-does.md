---
plane: Fabric
spotultra_id: "620"
operation_id: Items_UpdateSQLDatabase
capability: sql/sql-database/update
method: PATCH
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 620 — Items_UpdateSQLDatabase

## Operation

PATCH `/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the properties of one existing SQL database, identified by its ID within its workspace. Per the request payload defined for this operation, the only property it changes is the database's `description` (up to 256 characters) — it does not rename the database, change its connection settings, alter its schema, or touch its backup or restore configuration.

## What it returns or changes

The request body is an `UpdateSQLDatabaseRequest` containing just a `description` field. On success (HTTP 200), the response returns the full, updated `SQLDatabase` object reflecting the new description alongside the database's other unchanged properties (`id`, `displayName`, `type`, `workspaceId`, `properties`, `sensitivityLabel`, and so on).

## Who can call it and at what scope

The change is scoped to the single database named in the path. The caller must have *read and write* permissions for that SQL database. The required delegated scopes are SQLDatabase.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

`ItemNotFound` is returned if the database doesn't exist, and `InvalidRequest` if the update request itself is invalid. A 429 response includes a `Retry-After` header. No other rate limit, preview, or plan restriction is stated.
