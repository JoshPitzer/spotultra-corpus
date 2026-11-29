---
plane: Fabric
spotultra_id: "349"
operation_id: Items_GetItem
capability: tenant-inventory-audit/admin-items/get
method: GET
path: /v1/admin/workspaces/{workspaceId}/items/{itemId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 349 — Items_GetItem

## Operation

GET `/v1/admin/workspaces/{workspaceId}/items/{itemId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the properties of one specific Fabric or Power BI item, identified by its workspace id and item id, from anywhere in the tenant. For certain item types — Report, Dashboard, SemanticModel, App, and Dataflow — the `type` query parameter must also be supplied to resolve the item correctly.

## What it returns or changes

The response is a single `Item` record containing the item's id, type, name, optional description, state, last updated date and time, the workspace and capacity it belongs to, its folder id, the creator principal, its default identity (when applicable), and any applied tags. The `type` parameter changes which item is resolved when the item type requires it to disambiguate the lookup; it doesn't change the fields returned.

## Who can call it and at what scope

This is a Fabric tenant-admin operation under the `/admin/` path: it can retrieve any item in any workspace across the tenant, not only items the caller is a member of. The caller must be a Fabric administrator, or authenticate using a service principal. The required delegated scope is Tenant.Read.All or Tenant.ReadWrite.All. Supported identities are a user (holding Fabric administrator rights) or a service principal / managed identity.

## Limitations

Maximum 200 requests per hour. This API is part of a Preview release and is provided for evaluation and development purposes only; it isn't recommended for production use.
