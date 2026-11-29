---
plane: Fabric
spotultra_id: "463"
operation_id: Mirroring_GetMirroringStatus
capability: mirroring/mirrored-database/get-mirroring-status
method: POST
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/getMirroringStatus
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 463 — Mirroring_GetMirroringStatus

## Operation

POST `/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/getMirroringStatus` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Reports the current overall mirroring status of one specific mirrored database, identified by `mirroredDatabaseId`. This is a runtime status check, distinct from the item's basic properties (name, description) and distinct from its static definition (the mirroring configuration) — it answers whether replication is initializing, running, paused, stopping, or stopped right now.

Although issued as an HTTP POST, this operation sends no request body and takes no action of its own: it is a read of the mirroring instance's current lifecycle state. The spec explicitly marks it as not a long-running operation, so a single request returns the current status directly.

## What it returns or changes

Returns a `MirroringStatusResponse` with a `status` field taking one of: `Initializing` (SQL endpoint provisioning in progress), `Initialized` (provisioning succeeded, ready to start), `Starting`, `Running`, `Paused`, `Stopping`, or `Stopped`. An optional `error` field is populated if an error has occurred in mirroring. This is a read operation; it changes no tenant state.

## Who can call it and at what scope

The result is scoped to the single mirrored database identified in the path — not tenant-wide. The caller must have *read* permissions for that specific mirrored database. Required delegated scope: `MirroredDatabase.Read.All` or `MirroredDatabase.ReadWrite.All` or `Item.Read.All` or `Item.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

Not a long-running operation — no polling is needed. A `429` response includes a `Retry-After` header. Common error: `UnknownError` — an error occurred. None else stated.
