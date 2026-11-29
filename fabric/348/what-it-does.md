---
plane: Fabric
spotultra_id: "348"
operation_id: Items_DeleteItem
capability: fabric-items/item/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/items/{itemId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 348 — Items_DeleteItem

## Operation

DELETE `/v1/workspaces/{workspaceId}/items/{itemId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes a specific item, identified by its ID, from a workspace. For item types that support it, the default behavior is a soft delete — the item is removed from active use but retained in a recoverable state — rather than being immediately and permanently erased. A caller can instead request a hard delete, which permanently removes the item with no recovery path.

## What it returns or changes

The named item is removed from the workspace's active item set. If soft-deleted, the item still counts toward the workspace's maximum item limit even though it's no longer active. The optional `hardDelete` query parameter controls the behavior: `true` performs a permanent, unrecoverable deletion; `false` or omitting it performs a soft delete when the item type supports it. On success the response body is empty.

## Who can call it and at what scope

The effect is scoped to the single item and its containing workspace named in the request. Soft deletion requires the caller to have *write* permissions on the item. Hard, permanent deletion requires the caller to hold the workspace *Admin* role. The required delegated scope is the generic `Item.ReadWrite.All` or a type-specific scope such as `Notebook.ReadWrite.All`. User identities are always supported; service principals and managed identities are supported when the specific item type supports them.

## Limitations

Soft deletion is not available for every item type, and the tenant admin can disable the soft-deletion switch, both of which the service reports through specific error codes (`FeatureNotAvailable`, `UnsupportedItemType`, `TenantSwitchDisabled`). Soft-deleted items still count toward the workspace's item limit. The service also enforces a rate limit, returning a `Retry-After` header on `429` responses.
