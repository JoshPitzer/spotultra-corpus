---
plane: Fabric
spotultra_id: "664"
operation_id: Items_DeleteWarehouse
capability: warehouse/warehouse/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 664 — Items_DeleteWarehouse

## Operation

DELETE `/v1/workspaces/{workspaceId}/warehouses/{warehouseId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation removes one specific Fabric warehouse, identified by its workspace and warehouse IDs, from a workspace. By default the warehouse is soft-deleted, meaning it can potentially be recovered, provided the item type supports soft deletion and the tenant has not disabled the feature. Setting the `hardDelete` query parameter to `true` instead permanently deletes the warehouse, and the deletion cannot be undone.

Once the deletion succeeds, the warehouse and its data are no longer available in the workspace, and its display name is freed up for reuse by a new item.

## What it returns or changes

On success the operation returns a 200 status with no response body — there is nothing further to read back. The state change is on the tenant side: the targeted warehouse is removed from the workspace, either as a recoverable soft delete or, when `hardDelete=true` is passed, as a permanent and unrecoverable removal. The optional `hardDelete` boolean query parameter is the only parameter besides the required workspace and warehouse identifiers, and it is the switch between the two deletion behaviors.

## Who can call it and at what scope

Effects are scoped to the single warehouse identified in the path, not tenant-wide: the caller must have *write* permissions for that specific warehouse. The required delegated scope is Warehouse.ReadWrite.All or Item.ReadWrite.All. The operation supports user identities as well as service principal and managed identities.

## Limitations

The service enforces a rate limit; when exceeded, it returns a 429 response with a `Retry-After` header indicating how long to wait before retrying. Soft deletion is conditional: it can fail if the feature is not available, if the item type does not support it, or if a tenant administrator has disabled the soft-deletion switch, in which case the request returns an error rather than deleting the warehouse. Deletion can also fail if the warehouse or its parent item is not in a state that allows soft deletion.
