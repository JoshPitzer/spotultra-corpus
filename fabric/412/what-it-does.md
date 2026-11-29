---
plane: Fabric
spotultra_id: "412"
operation_id: Items_DeleteLakehouse
capability: lakehouse/lakehouse/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 412 — Items_DeleteLakehouse

## Operation

DELETE `/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}` — fabric plane, `api.fabric.microsoft.com`.

## What it does

Deletes a specific lakehouse, identified by its ID, from a specified workspace. By default the deletion is a soft delete when the item type supports it, meaning the lakehouse may be recoverable; passing the `hardDelete` flag as true permanently deletes the item so it cannot be recovered.

## What it returns or changes

Removes (or soft-deletes) the named lakehouse from the workspace, changing workspace state — a successful call returns no response body, just confirmation the request completed. The optional `hardDelete` query parameter determines whether the removal is permanent (`true`) or a recoverable soft delete (`false` or omitted, when the item type and tenant settings support it).

## Who can call it and at what scope

The effect is scoped to the single lakehouse and workspace named in the request — deleting one lakehouse does not affect any other lakehouse or workspace. The caller must hold *write* permissions for the lakehouse, and must present the delegated scope `Lakehouse.ReadWrite.All` or `Item.ReadWrite.All`. Both user identities and service principals or managed identities are supported.

## Limitations

Soft deletion is not guaranteed: it can fail if the feature isn't available, if the item type doesn't support it, if a tenant administrator has disabled the soft-delete tenant switch, or if the item or its parent item is in an invalid state for soft deletion. A caller without a sufficient workspace role receives an `InsufficientWorkspaceRole` error, and deleting an item that doesn't exist returns `ItemNotFound`. The service enforces a rate limit and returns a `Retry-After` header on a 429 response when it is exceeded.
