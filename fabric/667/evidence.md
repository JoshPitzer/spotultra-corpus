---
plane: Fabric
spotultra_id: "667"
operation_id: Items_GetConnectionString
capability: warehouse/warehouse/get-connection-string
method: GET
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/connectionString
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 667 — Items_GetConnectionString

## Spec source

`tools/sources/authoring/warehouse/actions/warehouse.json` — the operation located by `"x-spotultra-spotultra-id": "667"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/warehouse/actions/warehouse.json` (spec record)

Returns the SQL connection string of the specified warehouse. (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/connectionString"]["get"].summary`)

Permissions: The caller must have *read* permissions for the warehouse. The caller must have *viewer* or higher workspace role. (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/connectionString"]["get"].description`)

Required Delegated Scopes: Warehouse.Read.All or Warehouse.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/connectionString"]["get"].description`)

URI parameters: `guestTenantId` (query, string uuid, optional) — "The guest tenant ID if the end user's tenant is different from the warehouse tenant." (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/connectionString"]["get"].parameters[2].description`) `privateLinkType` (query, PrivateLinkType enum, optional) — "Indicates the type of private link this connection string uses. Additional `privateLinkType` types may be added over time," (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/connectionString"]["get"].parameters[3].description`) with values `None` ("No private link (default)." (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/connectionString"]["get"].parameters[3]["x-ms-enum"].values[0].description`)) and `Workspace` ("Workspace private Link." (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/connectionString"]["get"].parameters[3]["x-ms-enum"].values[1].description`)).

Responses: 200 OK returns a `ConnectionStringResponse` object — "Request completed successfully." (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/connectionString"]["get"].responses["200"].description`) 429 Too Many Requests — rate limit exceeded, with a `Retry-After` header. Other status codes carry common error codes: ItemNotFound (item not found), InvalidGuestTenantId (the provided guest tenant ID does not exist).

`ConnectionStringResponse` object has one field: `connectionString` (string) — "The SQL connection string for the workspace containing this warehouse." (`definitions["warehouse.ConnectionStringResponse"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/warehouse/items/get-connection-string

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.

Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/connectionString`, with optional parameters: `?guestTenantId={guestTenantId}&privateLinkType={privateLinkType}`.

Example: a `GET` on `/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/connectionString` with the optional `guestTenantId` (uuid) query parameter returns status 200 with an object body whose `connectionString` member is a string, described in the spec record above.
