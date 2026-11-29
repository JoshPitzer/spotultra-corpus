---
plane: Fabric
spotultra_id: "348"
operation_id: Items_DeleteItem
capability: fabric-items/item/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/items/{itemId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 348 — Items_DeleteItem

## 1. Removing a leftover test item

A developer created a throwaway Notebook while testing something and no longer needs it. They call this operation with the item's ID to soft-delete it, keeping the option to recover it briefly if it turns out to still be needed.

## 2. Permanently purging a decommissioned item

A workspace admin winding down an old project wants an item gone for good, with no chance of recovery, to free up the workspace's item quota. They call this operation with `hardDelete=true`.

## 3. Cleaning up after a failed or duplicated creation

An automation script accidentally created a duplicate item during a retry. Once it detects the duplicate, it calls this operation to delete the extra item and keep the workspace tidy.
