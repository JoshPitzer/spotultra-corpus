---
plane: Fabric
spotultra_id: "665"
operation_id: Items_GetWarehouse
capability: warehouse/warehouse/get
method: GET
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 665 — Items_GetWarehouse

## Spec source

`tools/sources/authoring/warehouse/actions/warehouse.json` — the operation located by `"x-spotultra-spotultra-id": "665"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/warehouse/actions/warehouse.json` (spec record)

Returns properties of the specified warehouse. (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}"]["get"].summary`)
Permissions: the caller must have read permissions for the warehouse. (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}"]["get"].description`)
Required Delegated Scopes: Warehouse.Read.All or Warehouse.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}"]["get"].description`)
URI parameters: `workspaceId` (path, required, uuid) — "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}"]["get"].parameters[0].description`); `warehouseId` (path, required, uuid) — "The warehouse ID." (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}"]["get"].parameters[1].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/warehouse/items/get-warehouse

Supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/warehouses/{warehouseId}`.
Response 200 returns a `Warehouse` object with `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `sensitivityLabel`, `defaultIdentity`, and a `properties` object containing `connectionString`, `createdDate`, `lastUpdatedTime`, and `collationType`.
Response 429 indicates the service rate limit was exceeded and returns a `Retry-After` header.
Other status codes include the common error code `ItemNotFound - The requested item was not found.`

## Upstream change

The spec copy was brought to `warehouse/swagger.json` paths["/workspaces/{workspaceId}/warehouses/{warehouseId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
