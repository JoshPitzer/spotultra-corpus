---
plane: Fabric
spotultra_id: "561"
operation_id: Items_DeleteReflex
capability: reflexes/reflex/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/reflexes/{reflexId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 561 — Items_DeleteReflex

## Commonly confused with

### Fabric 559 — Items_ListReflexes

This sibling lists the Reflex items in a workspace rather than removing one.

Choose Fabric 559 when: the goal is to discover which Reflex items exist, including finding an item's ID before acting on it.
Choose this operation when: a specific Reflex item's ID is already known and the goal is to remove it.

### Fabric 560 — Items_CreateReflex

This sibling creates a new Reflex item — the inverse of this delete.

Choose Fabric 560 when: a new Reflex item needs to be added to a workspace.
Choose this operation when: an existing Reflex item needs to be removed from a workspace.

### Fabric 562 — Items_GetReflex

This sibling reads a Reflex item's properties rather than removing it.

Choose Fabric 562 when: the goal is only to inspect a Reflex item's current properties.
Choose this operation when: the goal is to permanently or soft-delete the Reflex item.

### Fabric 563 — Items_UpdateReflex

This sibling modifies a Reflex item's display name or description in place rather than permanently or soft-removing it.

Choose Fabric 563 when: the item should keep existing but with a changed display name or description.
Choose this operation when: the item itself should no longer exist in the workspace.

### Fabric 564 — Items_GetReflexDefinition

This sibling retrieves the definition payload of a Reflex item rather than deleting the item.

Choose Fabric 564 when: the goal is to read the item's definition content, not remove the item.
Choose this operation when: the goal is to remove the item entirely, definition included.

### Fabric 565 — Items_UpdateReflexDefinition

This sibling replaces the definition payload of a Reflex item rather than deleting the item.

Choose Fabric 565 when: the item should keep existing but with new definition content.
Choose this operation when: the item itself should no longer exist in the workspace.
