---
plane: Fabric
spotultra_id: "564"
operation_id: Items_GetReflexDefinition
capability: reflexes/reflex/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/reflexes/{reflexId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 564 — Items_GetReflexDefinition

## Commonly confused with

### Fabric 559 — Items_ListReflexes

This sibling lists Reflex items in a workspace rather than retrieving one item's definition.

Choose Fabric 559 when: the goal is to see which Reflex items exist in a workspace.
Choose this operation when: a specific Reflex item's full definition content is needed.

### Fabric 560 — Items_CreateReflex

This sibling creates a new Reflex item rather than reading an existing one's definition.

Choose Fabric 560 when: no matching Reflex item exists yet and one needs to be provisioned.
Choose this operation when: an existing Reflex item's definition content needs to be read.

### Fabric 561 — Items_DeleteReflex

This sibling removes a Reflex item rather than reading it.

Choose Fabric 561 when: the goal is to remove the item entirely, definition included.
Choose this operation when: the goal is to read the item's definition content, not remove the item.

### Fabric 562 — Items_GetReflex

This sibling retrieves the reflex's basic properties and metadata (display name, description, folder, tags, sensitivity label), rather than its full definition payload.

Choose Fabric 562 when: only the item's basic metadata is needed, not the detailed content of its definition.
Choose this operation when: the item's full definition content is needed, not just its basic metadata.

### Fabric 563 — Items_UpdateReflex

This sibling writes changes to the reflex's basic metadata rather than reading its definition.

Choose Fabric 563 when: only the item's display name or description needs to change.
Choose this operation when: the item's definition content needs to be read.

### Fabric 565 — Items_UpdateReflexDefinition

This sibling writes a new definition rather than reading the current one.

Choose Fabric 565 when: the item's definition content needs to be replaced.
Choose this operation when: the item's current definition content needs to be read, without changing anything.
