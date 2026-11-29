---
plane: Fabric
spotultra_id: "351"
operation_id: Items_UpdateItem
capability: fabric-items/item/update
method: PATCH
path: /v1/workspaces/{workspaceId}/items/{itemId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 351 — Items_UpdateItem

## 1. Renaming an item to match a naming convention

A workspace owner is standardizing names across a team's items and finds one Lakehouse still using its original placeholder name. They call this operation to give it a clearer, convention-matching display name.

## 2. Adding a description to an undocumented item

Someone notices an item with no description, making it unclear what it's for. They call this operation to add a description so other workspace members understand its purpose at a glance.

## 3. Correcting a typo made at creation time

A person who just created an item realizes they misspelled its display name. Rather than deleting and recreating it, they call this operation to fix the name in place.
