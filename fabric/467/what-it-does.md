---
plane: Fabric
spotultra_id: "467"
operation_id: Items_UpdateMirroredDatabaseDefinition
capability: mirroring/mirrored-database/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 467 — Items_UpdateMirroredDatabaseDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Overrides the full mirroring definition of one specific, already-existing mirrored database with a new definition supplied in the request body. This replaces the structured configuration (its definition parts, such as `mirroring.json`) that determines what the item mirrors and how — it is a wholesale replacement of the definition, not a partial edit of individual settings within it.

This operation only affects the definition; it does not change the item's display name or description (those are handled by the plain update operation) and it does not itself start or stop the mirroring process.

## What it returns or changes

Replaces the mirrored database's `definition` — a `format` and a `parts` array, each part carrying a `path`, a `payload` (typically inline base64-encoded content), and a `payloadType` — with the definition supplied in the request. A successful synchronous call returns `200 OK` with no response body; because this is a long-running operation, a `202 Accepted` may be returned instead while the update is in progress, trackable via the `Location` and `x-ms-operation-id` headers.

## Who can call it and at what scope

The effect is scoped to the single mirrored database identified in the path — not tenant-wide. The caller must have *read and write* permissions for that specific mirrored database. Required delegated scope: `MirroredDatabase.ReadWrite.All` or `Item.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

Supports long-running operations, so a `202 Accepted` response with `Location`, `x-ms-operation-id`, and `Retry-After` headers may need to be polled to completion. A `429` response includes a `Retry-After` header. Common errors: `OperationNotSupportedForItem` — operation not supported for the requested item; `CorruptedPayload` — the provided definition payload is corrupted. While mirroring runs, an update that changes the source type, database or default schema, or leaves the default schema out, is refused with `InvalidPropertyChangeInMirroringDefinition`; its message also names the connection. After a stop (fabric/466), a default schema could be added.
