---
plane: Fabric
spotultra_id: "384"
operation_id: Items_ListItemAccessDetails
capability: user-access/access-details/item
method: GET
path: /v1/admin/workspaces/{workspaceId}/items/{itemId}/users
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 384 — Items_ListItemAccessDetails

## Spec source

`tools/sources/authoring/user-access/actions/access-details.json` — the operation located by `"x-spotultra-spotultra-id": "384"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/access-details.json` (spec record)

Returns a list of users (including groups and service principals) and lists their workspace roles. (`paths["/v1/admin/workspaces/{workspaceId}/items/{itemId}/users"]["get"].summary`)
Note: this API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. (`paths["/v1/admin/workspaces/{workspaceId}/items/{itemId}/users"]["get"].description`)
Permissions: the caller must be a Fabric administrator or authenticate using a service principal. (`paths["/v1/admin/workspaces/{workspaceId}/items/{itemId}/users"]["get"].description`)
Required Delegated Scopes: Tenant.Read.All or Tenant.ReadWrite.All. (`paths["/v1/admin/workspaces/{workspaceId}/items/{itemId}/users"]["get"].description`)
Limitations: Maximum 200 requests per hour. (`paths["/v1/admin/workspaces/{workspaceId}/items/{itemId}/users"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/items/list-item-access-details

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
URI: `GET https://api.fabric.microsoft.com/v1/admin/workspaces/{workspaceId}/items/{itemId}/users`, with an optional `type` query parameter — the type of the item; required when querying for item types Report, Dashboard, SemanticModel, App, or Dataflow.
Response 200 OK returns `ItemAccessDetailsResponse`: an `accessDetails` array of `ItemAccessDetails` entries, each with a `principal` (User, ServicePrincipal, Group, ServicePrincipalProfile, or EntireTenant) and `itemAccessDetails` (an `ItemAccessDetail` with the item `type`, its `permissions` such as Read/Write/Reshare/Explore/Execute, and `additionalPermissions` such as `readAll` or `viewOutput`).
The sample `200 OK` response holds one `accessDetails` entry per principal, each pairing a `principal` (`id`, `displayName`, `type`, plus type-specific details) with `itemAccessDetails` (the item `type` plus `permissions` and `additionalPermissions` arrays), and lists principals of different types together; the contract marks all of these members optional.
Common error codes: `ItemNotFound` — Item ID doesn't exist; `InvalidItemType` — Item type isn't valid.
429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header.
