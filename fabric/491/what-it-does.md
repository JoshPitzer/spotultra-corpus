---
plane: Fabric
spotultra_id: "491"
operation_id: Items_DeleteMountedDataFactory
capability: data-factory/mounted-data-factory/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 491 — Items_DeleteMountedDataFactory

## Operation

DELETE `/v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes a specific mounted data factory item, identified by its item ID, from a Fabric workspace. Deleting the mounted item removes it from the workspace; it does not describe any effect on the underlying Azure Data Factory resource itself, only on the Fabric item that represents the mount.

By default the item is soft-deleted if the item type supports soft deletion, meaning it may be recoverable. The caller can request a hard delete instead, which permanently removes the item with no possibility of recovery.

## What it returns or changes

The tenant state change is the removal (soft or permanent) of the named mounted data factory item from the workspace. The optional `hardDelete` query parameter controls the deletion mode: `true` permanently deletes the item; `false` or omitted performs a soft delete if supported. A successful call returns HTTP 200 with no response body.

## Who can call it and at what scope

The effect is scoped to the single mounted data factory item and its workspace named in the request — it does not affect other items or other workspaces. The caller must have write permissions for the mounted data factory being deleted. The required delegated scopes are MountedDataFactory.ReadWrite.All or Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded it returns HTTP 429 with a `Retry-After` header. Soft deletion may not be available for all item types, may be disabled by the tenant admin, or may fail if the item or its parent item is not in a state that supports soft deletion — the spec documents these as distinct error codes (`FeatureNotAvailable`, `UnsupportedItemType`, `TenantSwitchDisabled`, `InvalidTargetItemStateForSoftDeletion`, `InvalidParentItemStateForSoftDeletion`). No preview or beta flag is stated.
