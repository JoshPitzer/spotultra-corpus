---
plane: Fabric
spotultra_id: "461"
operation_id: Items_UpdateMirroredDatabase
capability: mirroring/mirrored-database/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 461 — Items_UpdateMirroredDatabase

## Operation

PATCH `/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Updates the basic item-level properties of one specific, already-existing mirrored database. The update covers exactly two fields — the item's display name and its description — and nothing about the mirroring configuration itself: the mirroring pipeline's definition (its parts, format, and payload) is a separate resource updated only through the dedicated update-definition operation.

This operation changes only item metadata that a caller sees when browsing the workspace; it does not touch the underlying mirroring pipeline, does not affect whether mirroring is running, and does not change the SQL endpoint or OneLake tables path associated with the item.

## What it returns or changes

Changes the specified mirrored database's `displayName` and/or `description` — both optional in the request body, so either can be supplied alone. Returns the updated `MirroredDatabase` object in the `200 OK` response, reflecting the new values.

## Who can call it and at what scope

The effect is scoped to the single mirrored database identified in the path — not tenant-wide. The caller must have *read and write* permissions for that specific mirrored database. Required delegated scope: `MirroredDatabase.ReadWrite.All` or `Item.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

The request body accepts only `displayName` and `description` — no other item or mirroring properties can be changed through this operation. A `429` response includes a `Retry-After` header. Common errors: `ItemNotFound` — the item doesn't exist; `InvalidRequest` — the update request is invalid (for example, an invalid display name).
