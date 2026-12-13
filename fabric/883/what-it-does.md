---
plane: Fabric
spotultra_id: "883"
operation_id: Items_GetSqlEndpointMetadataSyncMigrationStatus
capability: sql/sql-endpoint/get-sql-endpoint-metadata-sync-migration-status
method: GET
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/metadataSyncMigrationStatus
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 883 — Items_GetSqlEndpointMetadataSyncMigrationStatus

## Operation

GET `/v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/metadataSyncMigrationStatus` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Reports where a SQL analytics endpoint stands in the metadata sync migration: which synchronization architecture it uses (`V1`, regular tables, or `V2`, external tables), the direction of any migration under way, and the result of the most recent completed attempt.

## What it returns or changes

This is a read operation and changes nothing. The 200 response has `syncArchitectureVersion` (it stays at the source version while a migration runs and changes only when the migration ends), `itemMigrationDirection` (`MigratingToV2` or `MigratingToV1`, omitted when nothing is running), `tableFailures` (each with `schema`, `tableName` and `error`, from the last completed attempt) and `lastMigrationAttempt` (source and target versions, `itemMigrationStatus` of `Succeeded`, `PartiallySucceeded` or `Failed`, and `completedDateTime`; omitted if none was attempted).

## Who can call it and at what scope

The read is scoped to one SQL analytics endpoint in one workspace. The caller needs read permission on the endpoint item. Delegated scopes: Item.Read.All, Item.ReadWrite.All, SQLEndpoint.Read.All or SQLEndpoint.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

Metadata sync migration is in Preview. `ItemNotFound` is a documented error. The service enforces a rate limit and returns 429 with a `Retry-After` header, in seconds, when it is exceeded.
