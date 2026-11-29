---
plane: Fabric
spotultra_id: "376"
operation_id: Items_MoveItem
capability: fabric-items/item/move
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/move
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 376 — Items_MoveItem

## Operation

POST `/v1/workspaces/{workspaceId}/items/{itemId}/move` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation moves a specific item to a different folder within the same workspace. It does not move an item across workspaces — only between folders inside the one workspace the item already belongs to. If the item has child items, they move along with it as a unit; a child item cannot be moved independently of its parent.

## What it returns or changes

The caller supplies a `targetFolderId` naming the destination folder; if it's omitted, the item is moved to the workspace root instead of any folder. On success, the response returns the moved item (and any child items moved with it) reflecting their new `folderId`, or no `folderId` at all when moved to the workspace root.

## Who can call it and at what scope

The change is scoped to the single named item (and its children) within its workspace; it does not move an item between workspaces. The caller must hold the *contributor* role or higher on the workspace. The required delegated scope is `Workspace.ReadWrite.All`. Both user identities and service principals or managed identities are supported.

## Limitations

A child item cannot be moved on its own — moving its parent moves it too. The service also enforces a rate limit, returning a `Retry-After` header on `429` responses.
