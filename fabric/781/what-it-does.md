---
plane: Fabric
spotultra_id: "781"
operation_id: Monitoring_ListTablesMirroringStatus
capability: mirroring/mirrored-catalog/tables-mirroring-status
method: GET
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/tablesMirroringStatus
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 781 — Monitoring_ListTablesMirroringStatus

## Operation

GET `/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/tablesMirroringStatus` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Lists the mirroring status of each table in one MirroredCatalog item, showing which tables are running, stopped or failed and when each last synced.

## What it returns or changes

This is a read operation and changes nothing. The 200 response has a `value` array with one entry per table: `schemaName` (the leaf namespace), `name`, `status` (`Running`, `Stopped` or `Failed`), `lastSyncDateTime` (null until the table finishes its first sync cycle), `lastUpdateDateTime` (last successful shortcut creation or update, null if never) and `error` when mirroring that table failed. `continuationToken` and `continuationUri` appear when more pages remain.

## Who can call it and at what scope

The call is scoped to one mirrored catalog in a workspace. The caller needs read permission on the mirrored catalog. Delegated scopes: Item.Read.All or Item.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

The API is paginated. A 429 response carries a `Retry-After` header. The documented error `ItemNotFound` means the item was not found. This is the released version of the per-table status listing; unlike its beta twin `fabric/455`, it needs no `beta` query parameter.
