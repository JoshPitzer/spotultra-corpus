---
plane: Fabric
spotultra_id: "451"
operation_id: Items_UpdateMirroredCatalog
capability: mirroring/mirrored-catalog/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 451 — Items_UpdateMirroredCatalog

## Operation

PATCH `/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the basic metadata of one specific Mirrored Catalog item, identified by its ID, within a specified workspace. The update is narrow in scope: it covers only the item's `displayName` and `description`. It does not touch the mirroring configuration itself — the source connection, the mirrored namespace scope, or the mounted tables. Those live in the item's separate definition and are read with the get-definition operation and changed with the update-definition operation, not with this one.

## What it returns or changes

The request body accepts `displayName` (the item's display name, following item-type naming rules) and `description` (up to 256 characters), both optional. On success, the operation changes the named fields on the item and returns the updated `MirroredCatalog` object, including its unchanged `properties` block (`sourceType`, `connectionId`, `scope`, `oneLakeTablesPath`, `sqlEndpointProperties`) alongside the new `displayName`/`description`.

## Who can call it and at what scope

The effect is scoped to the single Mirrored Catalog item named by `mirroredCatalogId` inside the workspace named by `workspaceId`. The caller must have *read and write* permissions for that specific mirrored catalog. Required delegated scope is `Item.ReadWrite.All`. Supported identities are Microsoft Entra users, service principals, and managed identities.

## Limitations

The MirroredCatalog item type is currently in Preview. The update body only accepts `displayName` and `description` — it cannot change the source connection, scope, or mounted tables. A 429 response includes a `Retry-After` header. Documented common errors are `ItemNotFound` and `InvalidRequest`.
