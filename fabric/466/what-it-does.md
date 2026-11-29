---
plane: Fabric
spotultra_id: "466"
operation_id: Mirroring_StopMirroring
capability: mirroring/mirrored-database/stop-mirroring
method: POST
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/stopMirroring
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 466 — Mirroring_StopMirroring

## Operation

POST `/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/stopMirroring` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Stops the mirroring process for one specific mirrored database, identified by `mirroredDatabaseId`. This is a lifecycle action, not a metadata or definition change: it moves the item's mirroring instance from an active `Running` state toward `Stopping` and then `Stopped`, halting replication of new source changes into OneLake.

It takes no request body — the target item is identified entirely by the path — and returns no response payload beyond the success status. Stopping mirroring does not delete the item, its definition, or the data already mirrored; it only pauses the ongoing replication.

## What it returns or changes

Changes the mirrored database's runtime mirroring state, initiating the transition toward a `Stopped` status (as reported by the mirroring status operation). A successful call returns `200 OK` with no response body.

## Who can call it and at what scope

The effect is scoped to the single mirrored database identified in the path — not tenant-wide. The caller must have *read and write* permissions for that specific mirrored database. Required delegated scope: `MirroredDatabase.ReadWrite.All` or `Item.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

A `429` response includes a `Retry-After` header. Common error: `UnknownError` — an error occurred. None else stated.
