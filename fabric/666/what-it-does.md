---
plane: Fabric
spotultra_id: "666"
operation_id: Items_UpdateWarehouse
capability: warehouse/warehouse/update
method: PATCH
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 666 — Items_UpdateWarehouse

## Operation

PATCH `/v1/workspaces/{workspaceId}/warehouses/{warehouseId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the properties of an existing warehouse in a Microsoft Fabric workspace, identified by its warehouse ID. It changes metadata on a warehouse that already exists rather than creating a new one or changing the underlying data inside it.

The caller supplies the workspace ID and warehouse ID as path parameters, and a request body containing the fields to change. Only `displayName` and `description` can be updated through this operation; other properties, such as the warehouse's connection string or collation type, are not modified by this call.

## What it returns or changes

The response is the updated `Warehouse` object, reflecting the new `displayName` and/or `description` alongside the warehouse's other unchanged properties (`id`, `type`, `workspaceId`, `properties` such as `connectionString`, `createdDate`, `lastUpdatedTime`, and `collationType`). The operation changes the warehouse's display name and/or description in the workspace. Notable optional parameters: `displayName` renames the warehouse (subject to the naming rules for its item type), and `description` replaces the warehouse's description, up to 256 characters.

## Who can call it and at what scope

The effect is scoped to the single warehouse identified by `warehouseId` within the given workspace — it does not affect other warehouses or the tenant at large. The caller must have read and write permissions for that specific warehouse. It requires the delegated scope Warehouse.ReadWrite.All or Item.ReadWrite.All. Both user identities and service principal / managed identity callers are supported.

## Limitations

The warehouse description has a maximum length of 256 characters. The service enforces a rate limit; when exceeded, it returns a 429 response with a `Retry-After` header. If the specified warehouse doesn't exist, the API returns `ItemNotFound`; if the update request itself is malformed, it returns `InvalidRequest`.
