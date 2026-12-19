---
plane: Fabric
spotultra_id: "384"
operation_id: Items_ListItemAccessDetails
capability: user-access/access-details/item
method: GET
path: /v1/admin/workspaces/{workspaceId}/items/{itemId}/users
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 384 — Items_ListItemAccessDetails

## Operation

GET `/v1/admin/workspaces/{workspaceId}/items/{itemId}/users` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of users, groups, and service principals that have access to one specific item inside a Fabric workspace, together with the exact permissions each principal holds on that item — such as Read, Write, Reshare, Explore, or Execute, plus any additional workload-specific permissions like `readAll` or `viewOutput`. It targets a single, already-identified item within a single workspace, not the workspace as a whole and not every item in it. This read lists existing permissions. To grant direct access to a single item, use Share in the Fabric portal.

For item types that Fabric itself cannot infer from the ID alone — Report, Dashboard, SemanticModel, App, and Dataflow — the caller must also supply the item's `type` as a query parameter.

This API is part of a Preview release and is provided for evaluation and development purposes only; it may change based on feedback and is not recommended for production use.

## What it returns or changes

The response is an `ItemAccessDetailsResponse` with an `accessDetails` array. Each entry names a `principal` (a User, ServicePrincipal, Group, ServicePrincipalProfile, or EntireTenant, including its display name) and that principal's `itemAccessDetails` — the item's `type`, the `permissions` it grants that principal, and any `additionalPermissions`. Nothing is changed by this call; it is read-only.

## Who can call it and at what scope

This is a tenant-wide admin operation: it runs against the Fabric Admin API and can return access details for any item in any workspace in the tenant, not only workspaces the caller is a member of. The caller must be a Fabric administrator, or authenticate using a service principal, and must present the `Tenant.Read.All` or `Tenant.ReadWrite.All` delegated scope. Both user identities and service principals or managed identities are supported.

## Limitations

Maximum 200 requests per hour. This API is part of a Preview release: it is provided for evaluation and development purposes only, may change based on feedback, and is not recommended for production use. A `429 Too Many Requests` response returns a `Retry-After` header. Common error codes: `ItemNotFound` (the item ID doesn't exist) and `InvalidItemType` (the item type isn't valid).
