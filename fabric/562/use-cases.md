---
plane: Fabric
spotultra_id: "562"
operation_id: Items_GetReflex
capability: reflexes/reflex/get
method: GET
path: /v1/workspaces/{workspaceId}/reflexes/{reflexId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 562 — Items_GetReflex

## 1. Confirming a Reflex item's current display name before updating it

A script is about to update a Reflex item's description but wants to confirm it's targeting the right item first. Getting the item by its known ID returns its current display name and description to verify against.

## 2. Checking which folder a Reflex item is currently in

A workspace reorganization needs to know exactly where a specific Reflex item currently sits before deciding whether to move related content around it. Retrieving the item's properties reveals its current `folderId`.

## 3. Verifying a sensitivity label is applied to a specific item

A compliance check needs to confirm that a particular Reflex item still has its required sensitivity label applied. Getting the item's properties by ID returns its current `sensitivityLabel`, if any.
