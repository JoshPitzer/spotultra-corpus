---
plane: Fabric
spotultra_id: "632"
operation_id: Items_GetConnectionString
capability: sql/sql-endpoint/get-connection-string
method: GET
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{sqlEndpointId}/connectionString
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 632 — Items_GetConnectionString

## Operation

GET `/v1/workspaces/{workspaceId}/sqlEndpoints/{sqlEndpointId}/connectionString` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the SQL connection string for one specific SQL endpoint, identified by its ID, within a specific workspace. It is item-scoped: it returns connection information for exactly the one SQL endpoint named in the path, not a list of endpoints and not any table data behind it. The connection string is what a client tool (for example, a SQL client or reporting tool) uses to connect to and query the SQL analytics surface of the underlying lakehouse or warehouse.

Two optional query parameters refine the result: `guestTenantId`, used when the end user's tenant differs from the SQL endpoint's own tenant, and `privateLinkType`, which indicates whether the returned connection string should reflect a private-link connection (`None` or `Workspace`).

## What it returns or changes

The response is a `ConnectionStringResponse` object with one field, `connectionString`, which holds the SQL connection string of the workspace that this SQL endpoint belongs to. The call only reads; it leaves tenant state unchanged.

## Who can call it and at what scope

The result is scoped to the single SQL endpoint identified in the path, within the workspace identified by `workspaceId`. The caller must have read permissions for the underlying warehouse and must have a *viewer* or higher workspace role. Supported identities are user, service principal, and managed identity.

## Limitations

A 429 response includes a `Retry-After` header indicating how long to wait before retrying. Common errors: `ItemNotFound` (the requested item was not found) and `InvalidGuestTenantId` (the supplied guest tenant ID does not exist). No other rate limits, preview flags, or plan restrictions are stated.
