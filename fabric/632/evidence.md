---
plane: Fabric
spotultra_id: "632"
operation_id: Items_GetConnectionString
capability: sql/sql-endpoint/get-connection-string
method: GET
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{sqlEndpointId}/connectionString
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 632 — Items_GetConnectionString

## Spec source

`tools/sources/authoring/sql/actions/sql-endpoint.json` — the operation located by `"x-spotultra-spotultra-id": "632"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/sql/actions/sql-endpoint.json` (spec record)

Returns the SQL connection string of the specified warehouse. (`paths["/v1/workspaces/{workspaceId}/sqlEndpoints/{sqlEndpointId}/connectionString"]["get"].summary`)
Permissions: the caller must have *read* permissions for the warehouse; the caller must have *viewer* or higher workspace role. (`paths["/v1/workspaces/{workspaceId}/sqlEndpoints/{sqlEndpointId}/connectionString"]["get"].description`)
Required Delegated Scopes: SQLEndpoint.Read.All or SQLEndpoint.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/sqlEndpoints/{sqlEndpointId}/connectionString"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/sqlendpoint/items/get-connection-string

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/sqlEndpoints/{sqlEndpointId}/connectionString`, with optional query parameters `guestTenantId` and `privateLinkType`.
`guestTenantId`: the guest tenant ID if the end user's tenant differs from the SQL endpoint's tenant.
`privateLinkType`: indicates the type of private link the connection string uses (`None` or `Workspace`).
The response body is a `ConnectionStringResponse` whose `connectionString` field holds the SQL connection string of the workspace in which this SQL endpoint lives.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common errors: `ItemNotFound` — the requested item was not found; `InvalidGuestTenantId` — the provided ID does not exist.
Note: in the spec copy the summary and the permissions text refer to a warehouse, whereas the path parameter is `sqlEndpointId` and the delegated scopes include `SQLEndpoint.Read.All` and `SQLEndpoint.ReadWrite.All`; the reference page also names the path parameter `sqlEndpointId` and frames its permissions and scopes around the SQL endpoint. This reflects that a SQL endpoint is the automatically generated SQL analytics surface for a Fabric lakehouse or warehouse.
