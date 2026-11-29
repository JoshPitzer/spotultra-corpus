---
plane: Fabric
spotultra_id: "667"
operation_id: Items_GetConnectionString
capability: warehouse/warehouse/get-connection-string
method: GET
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/connectionString
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 667 — Items_GetConnectionString

## Operation

GET `/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/connectionString` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the SQL connection string for a specific Fabric warehouse, identified by its workspace and warehouse IDs. The connection string is the endpoint a SQL client or tool needs to connect directly to the warehouse's data using standard SQL tooling. Optionally, a `guestTenantId` can be supplied when the caller's tenant differs from the tenant that owns the warehouse, and a `privateLinkType` can be specified to indicate that the connection string should route over a private link (`None` for no private link, the default, or `Workspace` for a workspace private link).

## What it returns or changes

The operation is read-only and changes no tenant state. On success it returns a `ConnectionStringResponse` object containing a single field, `connectionString`, holding the SQL connection string string value used to connect to the warehouse. The `guestTenantId` parameter changes which tenant's identity is used to resolve the connection when the caller is a guest in the warehouse's tenant, and `privateLinkType` changes whether the returned string is routed over a private network path.

## Who can call it and at what scope

The result is scoped to the single warehouse named in the path, not tenant-wide: the caller must have *read* permissions for that specific warehouse, and must also hold *viewer* or higher role on the containing workspace. The required delegated scope is Warehouse.Read.All, Warehouse.ReadWrite.All, Item.Read.All, or Item.ReadWrite.All. The operation supports user identities as well as service principal and managed identities.

## Limitations

The service enforces a rate limit; when exceeded, it returns a 429 response with a `Retry-After` header indicating how long to wait before retrying. If the warehouse does not exist, the request fails with an ItemNotFound error; if an invalid `guestTenantId` is supplied, it fails with an InvalidGuestTenantId error.
