---
plane: Fabric
spotultra_id: "802"
operation_id: Items_UpdateLogicalId
capability: fabric-items/item/update-logical-id
method: PATCH
path: /v1/workspaces/{workspaceId}/items/{itemId}/logicalId
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 802 — Items_UpdateLogicalId

## 1. Resolving a conflict before a Git update

A workspace connected to Git has an item whose logical id conflicts with another, and the update from Git cannot proceed. The engineer reads the item with fabric/350 to see its `logicalId`, calls this operation with a new unique value, and then retries the update with fabric/317.

## 2. Re-linking a recreated item

A report was deleted and recreated by hand, so it no longer corresponds to its copy in the production workspace. The team reads the production item's logical id with fabric/350 and sets the same value on the recreated item with this operation.

## 3. Checking automation first

Before changing a notebook's logical id, an engineer lists workspace items with fabric/343 and checks which scripts reference the old value, then calls this operation and updates those scripts with the new id from the response.
