---
plane: Fabric
spotultra_id: "349"
operation_id: Items_GetItem
capability: tenant-inventory-audit/admin-items/get
method: GET
path: /v1/admin/workspaces/{workspaceId}/items/{itemId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 349 — Items_GetItem

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/admin-items.json` — the operation located by `"x-spotultra-spotultra-id": "349"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/admin-items.json` (spec record)

This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. (`paths["/v1/admin/items"]["get"].description`)
Permissions: The caller must be a Fabric administrator or authenticate using a service principal. (`paths["/v1/admin/items"]["get"].description`)
Required Delegated Scopes: Tenant.Read.All or Tenant.ReadWrite.All. (`paths["/v1/admin/items"]["get"].description`)
Limitations: Maximum 200 requests per hour. (`paths["/v1/admin/items"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/items/get-item

Returns the specified Fabric or PowerBI item.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/admin/workspaces/{workspaceId}/items/{itemId}`, with optional parameter `type`.
URI parameters: `itemId` (path, required, uuid) — the item ID; `workspaceId` (path, required, uuid) — the workspace ID; `type` (query, optional) — the type of the item; required when querying for the following types: Report, Dashboard, SemanticModel, App, Dataflow.
Response 200: `Item` object with fields `capacityId`, `creatorPrincipal`, `defaultIdentity`, `description`, `folderId`, `id`, `lastUpdatedDate`, `name`, `state`, `tags`, `type`, `workspaceId`.
429 Too Many Requests: the service rate limit was exceeded; the server returns a `Retry-After` header.
Other status codes: common error codes include `ItemNotFound` — Item ID doesn't exist, and `InvalidItemType` — Item type isn't valid.
