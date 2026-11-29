---
plane: Fabric
spotultra_id: "216"
operation_id: Items_DeleteDataflow
capability: dataflows/dataflows/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 216 — Items_DeleteDataflow

## Operation

DELETE `/v1/workspaces/{workspaceId}/dataflows/{dataflowId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes one specific Dataflow item from a Fabric workspace. The caller identifies the target precisely by naming both the workspace (`workspaceId`) and the dataflow (`dataflowId`) in the path.

By default, the item is soft-deleted if the item type supports it, meaning it may be recoverable through whatever soft-deletion recovery path the tenant supports. Setting the optional `hardDelete` query parameter to true instead permanently deletes the item so it cannot be recovered.

## What it returns or changes

This is a write operation that removes tenant state: the named Dataflow item is deleted from the workspace, either soft-deleted (recoverable) or hard-deleted (permanent) depending on the `hardDelete` parameter. A successful call returns `200 OK` with no response body.

## Who can call it and at what scope

The effect is scoped to the single Dataflow item named by `workspaceId` and `dataflowId` in the path. The caller must have *write* permissions for the dataflow. Required delegated scopes are Dataflow.ReadWrite.All or Item.ReadWrite.All. Both user and service principal/managed identity callers are supported.

## Limitations

The service enforces a rate limit; a `429 Too Many Requests` response includes a `Retry-After` header. Deletion can fail with `ItemNotFound`, `InsufficientWorkspaceRole` if the caller lacks the necessary workspace role, `FeatureNotAvailable` or `UnsupportedItemType` if soft deletion isn't available or supported for the item type, `TenantSwitchDisabled` if the tenant admin has disabled soft deletion, or `InvalidTargetItemStateForSoftDeletion`/`InvalidParentItemStateForSoftDeletion` if the item or its parent is in an invalid state for soft deletion.
