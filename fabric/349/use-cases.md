---
plane: Fabric
spotultra_id: "349"
operation_id: Items_GetItem
capability: tenant-inventory-audit/admin-items/get
method: GET
path: /v1/admin/workspaces/{workspaceId}/items/{itemId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 349 — Items_GetItem

## 1. Confirming an item's details during a tenant-wide investigation

A Fabric administrator, working from a tenant-wide item list or an alert that names a specific item id, needs to pull that one item's full details — its state, owner, and capacity — to complete an investigation. This operation returns exactly that record.

## 2. Verifying ownership before taking action on an item

Before restoring, reassigning, or otherwise acting on an item, an administrator wants to confirm who created it and what its current state and workspace are. Retrieving the item by its workspace id and item id supplies that confirmation.

## 3. Resolving an item that requires its type to be specified

An administrator has an item id for a Report and needs its properties, but this item type requires the `type` parameter to resolve correctly. Supplying both the item id and the type parameter retrieves the item's full properties.
