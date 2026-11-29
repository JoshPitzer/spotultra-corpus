---
plane: Fabric
spotultra_id: "169"
operation_id: Items_DeleteCopyJob
capability: data-factory/copy-job/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 169 — Items_DeleteCopyJob

## Operation

DELETE `/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes a specific copy job item — a Data Factory item type that moves data from a source to a destination — from a Fabric workspace. The copy job is identified by its workspace ID and its own item ID, both supplied as path parameters.

By default, the deletion is a soft delete: the item is removed from active use but, where the item type supports it, can potentially be recovered. Setting the optional `hardDelete` query parameter to `true` instead permanently deletes the copy job, and it cannot be recovered afterward. Omitting the parameter or setting it to `false` performs the soft delete.

## What it returns or changes

On success the operation returns a 200 status with no response body — the copy job is removed from the workspace's item inventory (soft-deleted, or permanently and irreversibly removed if `hardDelete=true` was specified). The only optional parameter is `hardDelete` (boolean): it switches between recoverable soft deletion and irreversible hard deletion. Soft deletion depends on the item type and tenant configuration supporting it; if it isn't supported, the request fails rather than falling back to hard delete.

## Who can call it and at what scope

The effect is scoped to the specific copy job item being deleted, not tenant-wide: the caller must have *write* permissions for that copy job — an item-level permission governed by the caller's role on the containing workspace (a workspace role such as contributor or higher, or item-level write access). The required delegated scopes are `CopyJob.ReadWrite.All` or `Item.ReadWrite.All`. Supported identities are: user (yes), and service principal or managed identity (yes).

## Limitations

The service enforces a rate limit; when exceeded, it returns 429 with a `Retry-After` header stating how many seconds to wait before retrying. Soft deletion is conditional: it can fail with `FeatureNotAvailable` if soft deletion isn't available, `UnsupportedItemType` if the copy job item type doesn't support it, or `TenantSwitchDisabled` if a tenant admin has disabled the feature. The item or its parent item must be in a valid state for soft deletion, or the request fails with `InvalidTargetItemStateForSoftDeletion` or `InvalidParentItemStateForSoftDeletion`. A caller without sufficient workspace role receives `InsufficientWorkspaceRole`.
