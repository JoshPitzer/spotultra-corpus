---
plane: Fabric
spotultra_id: "471"
operation_id: Items_DeleteMLExperiment
capability: ml/ml-experiment/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/mlExperiments/{mlExperimentId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 471 — Items_DeleteMLExperiment

## Operation

DELETE `/v1/workspaces/{workspaceId}/mlExperiments/{mlExperimentId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation removes one specific ML Experiment item, identified by `mlExperimentId`, from a Fabric workspace. By default the item is soft-deleted if the item type supports it, meaning it may be recoverable for a period rather than being immediately and permanently destroyed. Setting the optional `hardDelete` query parameter to `true` instead permanently deletes the item with no recovery path.

## What it returns or changes

This is a write operation: it removes the specified ML Experiment item from the workspace's item set. A successful call returns 200 OK with no response body. Whether the removal is a soft delete (recoverable, if the tenant and item type support the feature) or a hard delete (irreversible) is controlled entirely by the `hardDelete` query parameter.

## Who can call it and at what scope

The effect is scoped to the single ML Experiment item identified within the given workspace, not tenant-wide. The caller must have *write* permissions on that ML experiment. The required delegated scopes are `MLExperiment.ReadWrite.All` or `Item.ReadWrite.All`. Only the user identity is supported; service principals and managed identities are not.

## Limitations

Errors include `ItemNotFound` (the item does not exist), `InsufficientWorkspaceRole` (the caller lacks the required workspace role), `FeatureNotAvailable` (soft deletion is not available), `UnsupportedItemType` (this item type does not support soft deletion), `TenantSwitchDisabled` (a tenant admin has disabled soft deletion), `InvalidTargetItemStateForSoftDeletion`, and `InvalidParentItemStateForSoftDeletion` (the item's parent is not in an Active state). Rate-limited responses (429) include a `Retry-After` header. A hard delete cannot be undone.
