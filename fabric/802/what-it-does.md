---
plane: Fabric
spotultra_id: "802"
operation_id: Items_UpdateLogicalId
capability: fabric-items/item/update-logical-id
method: PATCH
path: /v1/workspaces/{workspaceId}/items/{itemId}/logicalId
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 802 — Items_UpdateLogicalId

## Operation

PATCH `/v1/workspaces/{workspaceId}/items/{itemId}/logicalId` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Sets a new logical id on an item. Corresponding instances of an item share the same logical id, and this operation is meant for resolving logical id conflicts.

The body has one required member, `logicalId`. Before changing it, review any automation that relies on the current value; otherwise it may fail to find the item or fail on a duplicate display name.

## What it returns or changes

Changes the item's logical id and returns 200 with a `LogicalIdResponse` containing the item's `logicalId`.

## Who can call it and at what scope

Scoped to one item in one workspace. The caller needs read and write permission on the item. Delegated scope: Item.ReadWrite.All, or the item-type scope *itemType*.ReadWrite.All (for example Notebook.ReadWrite.All). Supported identities: user, service principal and managed identity.

## Limitations

The logical id cannot be the empty GUID and must be unique within the workspace. The call is not allowed while a CI/CD operation is active in the workspace (`ActiveCiCdOperationInProgress`). `ItemNotFound` is returned for an unknown item. Throttling: the Unified Quota for Platform APIs allows 500 calls per minute and this API 50 calls per minute; a 429 response carries `Retry-After`.
