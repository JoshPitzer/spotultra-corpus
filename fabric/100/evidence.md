---
plane: Fabric
spotultra_id: "100"
operation_id: Users_ListAccessEntities
capability: user-access/user-access/list-access-entities
method: GET
path: /v1/admin/users/{userId}/access
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 100 — Users_ListAccessEntities

## Spec source

`tools/sources/authoring/user-access/actions/user-access.json` — the operation located by `"x-spotultra-spotultra-id": "100"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/user-access.json` (spec record)

Returns a list of permission details for Fabric and PowerBI items the specified user can access. (`paths["/v1/admin/users/{userId}/access"]["get"].summary`)
Note: this API is part of a Preview release and is provided for evaluation and development purposes only; it may change based on feedback and is not recommended for production use. (`paths["/v1/admin/users/{userId}/access"]["get"].description`)
Page order: 1. Fabric items, 2. Datamarts, 3. Reports, 4. Dashboards, 5. SemanticModels, 6. Apps, 7. Dataflows. (`paths["/v1/admin/users/{userId}/access"]["get"].description`)
Permissions: the caller must be a Fabric administrator or authenticate using a service principal. (`paths["/v1/admin/users/{userId}/access"]["get"].description`)
Required Delegated Scopes: Tenant.Read.All or Tenant.ReadWrite.All. (`paths["/v1/admin/users/{userId}/access"]["get"].description`)
Limitations: maximum 200 requests per hour. (`paths["/v1/admin/users/{userId}/access"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/users/list-access-entities

This API supports pagination: a maximum of 10,000 records can be returned per request, and the continuation token provided in the response is used to get the next 10,000 records.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/admin/users/{userId}/access`, with optional query parameters `type` (the item type) and `continuationToken`.
Response `AccessEntityResponse` object contains `accessEntities` (array of `AccessEntity`), `continuationToken`, and `continuationUri`.
`AccessEntity` fields: `id`, `displayName`, `category` (only value: `Item`), `type`, `itemAccessDetails` (containing `type`, `permissions` such as Read/Write/Reshare/Explore/Execute, and `additionalPermissions`).
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error: `InvalidPrincipal` — user ID doesn't exist in Microsoft Entra, or the caller doesn't have permissions to call the API.
