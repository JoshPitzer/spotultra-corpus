---
plane: Fabric
spotultra_id: "465"
operation_id: Mirroring_StartMirroring
capability: mirroring/mirrored-database/start-mirroring
method: POST
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/startMirroring
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 465 — Mirroring_StartMirroring

## Operation

POST `/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/startMirroring` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Starts the mirroring process for one specific mirrored database, identified by `mirroredDatabaseId`, that has already been created. This is a lifecycle action, not a metadata or definition change: it moves the item's mirroring instance from a stopped or initialized state toward actively replicating data from its source into OneLake.

It takes no request body — the target item is identified entirely by the path — and returns no response payload beyond the success status. Starting mirroring does not itself create the item or configure what it mirrors; those are handled by the create and update-definition operations respectively.

## What it returns or changes

Changes the mirrored database's runtime mirroring state, initiating the transition toward a `Running` status (as reported by the mirroring status operation). A successful call returns `200 OK` with no response body.

## Who can call it and at what scope

The effect is scoped to the single mirrored database identified in the path — not tenant-wide. The caller must have *read and write* permissions for that specific mirrored database. Required delegated scope: `MirroredDatabase.ReadWrite.All` or `Item.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

A `429` response includes a `Retry-After` header. Common error: `UnknownError` — an error occurred. None else stated.
