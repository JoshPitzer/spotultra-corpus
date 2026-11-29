---
plane: Fabric
spotultra_id: "780"
operation_id: Monitoring_GetMirroringStatus
capability: mirroring/mirrored-catalog/mirroring-status
method: GET
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/mirroringStatus
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 780 — Monitoring_GetMirroringStatus

## Operation

GET `/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/mirroringStatus` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Gets the overall mirroring status of one MirroredCatalog item: whether its mirroring is running, stopped or failed, and when it last tried to sync.

## What it returns or changes

This is a read operation and changes nothing. The 200 response has `status` (`Running`, `Stopped` or `Failed`), `lastSyncDateTime` (UTC, null if no sync has been attempted) and `error`, which holds item-level error details when the status is `Failed` and is null otherwise.

## Who can call it and at what scope

The call is scoped to one mirrored catalog in a workspace. The caller needs read permission on the mirrored catalog. Delegated scopes: Item.Read.All or Item.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

A 429 response carries a `Retry-After` header. The documented error `ItemNotFound` means the item was not found. This is the released version of the status check; unlike its beta twin `fabric/453`, it needs no `beta` query parameter.
