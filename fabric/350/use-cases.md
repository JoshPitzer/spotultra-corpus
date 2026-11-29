---
plane: Fabric
spotultra_id: "350"
operation_id: Items_GetItem
capability: fabric-items/item/get
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 350 — Items_GetItem

## 1. Confirming an item's current details

A person has an item's ID from an earlier step and needs to check its current display name and description before using it elsewhere. They call this operation with the item's ID to pull those details.

## 2. Checking an item's assigned identity

Someone verifying an identity migration wants to confirm that a specific item now has the expected service principal set as its default identity. They call this operation with `include=DefaultIdentity` to see the current assignment.

## 3. Verifying an item after creation or update

An automation script just created or updated an item and wants to confirm the change took effect before moving to the next step in a pipeline. It calls this operation with the item's ID to read back its current state.
