---
plane: Fabric
spotultra_id: "414"
operation_id: Items_UpdateLakehouse
capability: lakehouse/lakehouse/update
method: PATCH
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 414 — Items_UpdateLakehouse

## Operation

PATCH `/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Updates the properties of one specific, already-existing lakehouse, identified by its ID, within a specified workspace. It changes the lakehouse's display name and/or description; it does not touch the lakehouse's data, its OneLake paths, or its definition (shortcuts, schema, or data access roles).

## What it returns or changes

Changes the target lakehouse's `displayName` and/or `description` in place. On success it returns the updated `Lakehouse` object: `id`, `displayName`, `description`, `type`, `workspaceId`, and `sensitivityLabel`. The request body accepts `displayName` (must follow the naming rules for the item type) and `description` (up to 256 characters); either or both can be supplied to change just that property.

## Who can call it and at what scope

The effect is scoped to the single lakehouse named in the request — only that lakehouse's properties change, never any other lakehouse or the workspace as a whole. The caller must hold *read and write* permissions for the lakehouse, and must present the delegated scope `Lakehouse.ReadWrite.All` or `Item.ReadWrite.All`. Both user identities and service principals or managed identities are supported.

## Limitations

Updating a lakehouse that does not exist returns `ItemNotFound`; an invalid update request returns `InvalidRequest`. The service enforces a rate limit and returns a `Retry-After` header on a 429 response when it is exceeded. No plan or preview restrictions are stated.
