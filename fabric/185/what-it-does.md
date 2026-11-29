---
plane: Fabric
spotultra_id: "185"
operation_id: Items_DeleteDataAgent
capability: agents/data-agent/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 185 — Items_DeleteDataAgent

## Operation

DELETE `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation removes a specific DataAgent item from a Fabric workspace, identified by its workspace ID and item ID. By default it performs a soft delete if the item type supports that feature, meaning the DataAgent may still be recoverable through soft-deletion recovery mechanisms rather than being wiped immediately. The caller can instead request a hard delete, which permanently removes the item with no recovery path.

## What it returns or changes

This is a write: it removes tenant state by taking the named DataAgent out of the workspace (soft-deleted or permanently, depending on the request). A successful call returns 200 OK with no response body — there is nothing further to read back about the deleted item.

The `hardDelete` query parameter controls the deletion mode: when set to `true`, the item is permanently deleted and cannot be recovered; when set to `false` or omitted, the item is soft-deleted if the item type supports soft deletion.

## Who can call it and at what scope

The caller must hold *write* permissions on the specific DataAgent being deleted. This is caller-scoped and item-scoped: it acts only on the single DataAgent named in the path, within the workspace named in the path, not on other items or tenant-wide. It requires the delegated scope Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

Soft deletion may not be available for every item, may not be supported for this item type in a given tenant, or may be disabled tenant-wide by a Fabric administrator, in which case the corresponding error codes (`FeatureNotAvailable`, `UnsupportedItemType`, `TenantSwitchDisabled`) are returned instead of succeeding. Deletion can also fail if the item or its parent item is not in a state that supports soft deletion. The service enforces a rate limit and returns a `Retry-After` header on 429 responses.
