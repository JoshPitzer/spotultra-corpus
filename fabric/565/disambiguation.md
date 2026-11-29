---
plane: Fabric
spotultra_id: "565"
operation_id: Items_UpdateReflexDefinition
capability: reflexes/reflex/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/reflexes/{reflexId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 565 — Items_UpdateReflexDefinition

## Commonly confused with

### Fabric 559 — Items_ListReflexes

This sibling lists Reflex items in a workspace rather than updating one's definition.

Choose Fabric 559 when: the goal is to see which Reflex items exist in a workspace.
Choose this operation when: an existing Reflex item's definition content needs to be replaced.

### Fabric 560 — Items_CreateReflex

This sibling creates a new Reflex item rather than updating an existing one's definition.

Choose Fabric 560 when: the Reflex item does not exist yet and needs to be created, optionally with its definition supplied up front.
Choose this operation when: an existing Reflex item's definition content needs to be overwritten.

### Fabric 561 — Items_DeleteReflex

This sibling removes a Reflex item rather than updating its definition.

Choose Fabric 561 when: the item itself should no longer exist in the workspace.
Choose this operation when: the item should keep existing but with new definition content.

### Fabric 562 — Items_GetReflex

This sibling retrieves basic properties rather than replacing the definition.

Choose Fabric 562 when: only the item's current basic metadata needs to be read.
Choose this operation when: the item's definition content needs to be replaced.

### Fabric 563 — Items_UpdateReflex

This sibling writes changes to the reflex's basic metadata rather than its full definition.

Choose Fabric 563 when: only the item's display name or description needs to change.
Choose this operation when: the item's definition content (data sources, rules, actions) needs to be replaced.

### Fabric 564 — Items_GetReflexDefinition

This sibling reads the current definition without changing it.

Choose Fabric 564 when: the item's current definition content needs to be read, without changing anything.
Choose this operation when: the item's definition content needs to be replaced with a new one.
