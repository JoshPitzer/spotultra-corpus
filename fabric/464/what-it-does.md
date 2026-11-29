---
plane: Fabric
spotultra_id: "464"
operation_id: Mirroring_GetTablesMirroringStatus
capability: mirroring/mirrored-database/get-tables-mirroring-status
method: POST
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/getTablesMirroringStatus
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 464 — Mirroring_GetTablesMirroringStatus

## Operation

POST `/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/getTablesMirroringStatus` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Reports the mirroring status of each individual table (or view) within one specific mirrored database, identified by `mirroredDatabaseId`. Where the overall mirroring status operation reports a single status for the whole item, this operation breaks that down per source table — showing which tables are still initializing, snapshotting, actively replicating, reseeding, stopped, or failed.

Although issued as an HTTP POST, this operation sends no request body and performs no action of its own: it is a read of each table's current replication state and progress metrics. The spec explicitly marks it as not a long-running operation, and results are paginated for mirrored databases with many tables.

## What it returns or changes

Returns a `data` array, one entry per source table or view, each with: `sourceObjectType` (`Table` or `View`), `sourceSchemaName`, `sourceTableName`, `status` (`Initialized`, `Snapshotting`, `Replicating`, `Reseeding`, `Stopped`, or `Failed`), `metrics` (`processedBytes`, `processedRows`, `lastSyncDateTime`, and optionally `lastSyncLatencyInSeconds`), and an optional table-level `error`. A `continuationToken`/`continuationUri` is included when more results remain. This is a read operation; it changes no tenant state.

## Who can call it and at what scope

The result is scoped to the single mirrored database identified in the path — not tenant-wide. The caller must have *read* permissions for that specific mirrored database. Required delegated scope: `MirroredDatabase.Read.All` or `MirroredDatabase.ReadWrite.All` or `Item.Read.All` or `Item.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

Supports pagination via `continuationToken`; a mirrored database with many tables may require multiple requests to enumerate fully. Not a long-running operation — no polling of the request itself is needed. A `429` response includes a `Retry-After` header. Common error: `UnknownError` — an error occurred.
