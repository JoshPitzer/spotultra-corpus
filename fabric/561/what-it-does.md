---
plane: Fabric
spotultra_id: "561"
operation_id: Items_DeleteReflex
capability: reflexes/reflex/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/reflexes/{reflexId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 561 — Items_DeleteReflex

## Operation

DELETE `/v1/workspaces/{workspaceId}/reflexes/{reflexId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation removes a single, specified Reflex item — the Fabric Activator (Data Activator) item type that connects to data, monitors conditions, and triggers actions — from a workspace. It identifies the item to remove by its `reflexId`, alongside the `workspaceId` it belongs to.

By default the item is soft-deleted if the item type supports soft deletion, meaning it can potentially be recovered later. Passing the optional `hardDelete` query parameter as `true` instead permanently deletes the item, with no possibility of recovery.

## What it returns or changes

This is a write operation that removes tenant state: it deletes (soft or hard, depending on the `hardDelete` parameter) the specified Reflex item from the workspace. A successful call returns `200 OK` with no response body — there is no confirmation payload describing the deleted item.

## Who can call it and at what scope

The effect is scoped to the single named Reflex item: the caller must have *write* permissions on that specific reflex. The required delegated scopes are Reflex.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

A `429 Too Many Requests` response is returned if the service rate limit is exceeded, with a `Retry-After` header. Other documented error codes: `ItemNotFound`, `InsufficientWorkspaceRole`, `FeatureNotAvailable` (soft deletion not available), `UnsupportedItemType` (soft deletion not supported for this item type), `TenantSwitchDisabled` (soft deletion disabled by the tenant admin), `InvalidTargetItemStateForSoftDeletion`, and `InvalidParentItemStateForSoftDeletion` (the item's parent is not in an Active state).
