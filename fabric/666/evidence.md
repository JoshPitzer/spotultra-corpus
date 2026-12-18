---
plane: Fabric
spotultra_id: "666"
operation_id: Items_UpdateWarehouse
capability: warehouse/warehouse/update
method: PATCH
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 666 — Items_UpdateWarehouse

## Spec source

`tools/sources/authoring/warehouse/actions/warehouse.json` — the operation located by `"x-spotultra-spotultra-id": "666"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/warehouse/actions/warehouse.json` (spec record)

Updates the properties of the specified warehouse. (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}"]["patch"].summary`)
Permissions: the caller must have read and write permissions for the warehouse. (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}"]["patch"].description`)
Required Delegated Scopes: Warehouse.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}"]["patch"].description`)
Request body fields: `displayName` (optional) — "The warehouse display name. The display name must follow naming rules according to item type." (`definitions["warehouse.CreateWarehouseRequest"].properties.displayName.description`); `description` (optional) — "The warehouse description. Maximum length is 256 characters." (`definitions["warehouse.CreateWarehouseRequest"].properties.description.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/warehouse/items/update-warehouse

Supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/warehouses/{warehouseId}`.
URI parameters: `workspaceId` (path, required, uuid); `warehouseId` (path, required, uuid).
Response 200 returns the updated `Warehouse` object reflecting the new `displayName` and/or `description`.
Response 429 indicates the service rate limit was exceeded and returns a `Retry-After` header.
Other status codes include common error codes: `ItemNotFound - The requested item was not found.` and `InvalidRequest - Invalid update request.`

## Service behaviour

The upstream spec marks every request member optional and states no rule that a request must send
one. This operation itself was not sent an empty body. On 2026-12-17 (UTC), in a development
tenant, the AppBackend, DataBuildToolJob and EventSchemaSet updates (Fabric 151, 194 and 275),
which take the same optional `displayName` and `description`, were each sent with an empty body,
and each answered 400 with error code `InvalidInput` and the detail `InvalidParameter`:
`UpdateArtifactRequest should have at least one valid field to update`. That detail names Fabric's
shared item update request rather than one item type, so the spec copy gives `warehouse.UpdateWarehouseRequest`
`minProperties: 1` too, and the contract's body root carries `min_properties: 1`: a request must
send at least one of `displayName` and `description`.

## Upstream change

The spec copy was brought to `warehouse/swagger.json` paths["/workspaces/{workspaceId}/warehouses/{warehouseId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
