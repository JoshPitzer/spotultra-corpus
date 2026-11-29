---
plane: Fabric
spotultra_id: "347"
operation_id: Items_BulkMoveItems
capability: fabric-items/bulk/move
method: POST
path: /v1/workspaces/{workspaceId}/items/bulkMove
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 347 — Items_BulkMoveItems

## Operation

POST `/v1/workspaces/{workspaceId}/items/bulkMove` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation relocates multiple items within the same workspace to a target folder in a single call, instead of moving each item one at a time. Children items move together with their parent items; a child item cannot be moved on its own without its parent. If no target folder is specified, the items are moved to the workspace root rather than into any particular folder. The operation only reorganizes where items sit in the workspace's folder structure — it does not change the items' content or definitions.

## What it returns or changes

On success, every item in the request is moved to the target folder, and the response is a `MovedItems` object whose `value` array lists each moved item's id, display name, description, type, workspace id, and its new folder id (when the destination is a folder rather than the workspace root). This is a write operation: it changes the folder location of the named items. If the request fails, none of the items are moved — the operation does not partially apply.

## Who can call it and at what scope

The effect is scoped to the workspace named in the request: the caller must hold a *contributor* role or higher on that workspace, plus the delegated scope `Workspace.ReadWrite.All`. Both source and destination items and folders are within the same workspace; this is not a tenant-wide action. Both users and service principals or managed identities are supported callers.

## Limitations

A single request can't contain more than 50 items. No other rate limit beyond the standard `429` response with a `Retry-After` header is stated.
