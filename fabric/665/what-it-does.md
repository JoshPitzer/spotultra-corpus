---
plane: Fabric
spotultra_id: "665"
operation_id: Items_GetWarehouse
capability: warehouse/warehouse/get
method: GET
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 665 — Items_GetWarehouse

## Operation

GET `/v1/workspaces/{workspaceId}/warehouses/{warehouseId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the properties of one specific warehouse in a Microsoft Fabric workspace, identified by its warehouse ID. Rather than returning a collection of warehouses, it returns the full detail of a single, already-identified warehouse.

The caller supplies both the workspace ID and the warehouse ID as path parameters. The operation reads the warehouse's current state as stored by Fabric and returns it directly — no filtering, searching, or listing behavior is involved.

## What it returns or changes

The response is a single `Warehouse` object containing the warehouse's `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, any applied `tags`, its `sensitivityLabel`, `defaultIdentity`, and a `properties` object with `connectionString`, `createdDate`, `lastUpdatedTime`, and `collationType`. This operation is read-only and makes no changes to the warehouse or to tenant state.

## Who can call it and at what scope

The result is scoped to the single warehouse identified by `warehouseId` within the given workspace — it is not tenant-wide. The caller must have read permissions for that specific warehouse. It requires the delegated scope Warehouse.Read.All, Warehouse.ReadWrite.All, Item.Read.All, or Item.ReadWrite.All. Both user identities and service principal / managed identity callers are supported.

## Limitations

None stated beyond the standard rate limit: the service returns a 429 response with a `Retry-After` header when the rate limit is exceeded. If the specified warehouse doesn't exist, the API returns the common error code `ItemNotFound`.
