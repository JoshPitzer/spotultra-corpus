---
plane: Fabric
spotultra_id: "559"
operation_id: Items_ListReflexes
capability: reflexes/reflex/list
method: GET
path: /v1/workspaces/{workspaceId}/reflexes
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 559 — Items_ListReflexes

## Commonly confused with

### Fabric 560 — Items_CreateReflex

This sibling creates a new Reflex item in a workspace rather than listing the ones that already exist.

Choose Fabric 560 when: the goal is to bring a brand-new Reflex item into existence in a workspace.
Choose this operation when: the goal is to see the Reflex items that already exist in a workspace.

### Fabric 561 — Items_DeleteReflex

This sibling permanently or soft-deletes one specific, already-identified Reflex item rather than enumerating the items in a workspace.

Choose Fabric 561 when: a specific Reflex item's ID is already known and the goal is to remove it.
Choose this operation when: the goal is to discover which Reflex items exist, including finding an item's ID in the first place.

### Fabric 562 — Items_GetReflex

This sibling retrieves the properties of one specific Reflex item by ID, rather than every Reflex item in a workspace.

Choose Fabric 562 when: a specific Reflex item's ID is already known and only that one item's properties are needed.
Choose this operation when: the full set (or a folder's worth) of Reflex items in a workspace is needed, not just one.

### Fabric 563 — Items_UpdateReflex

This sibling changes the display name or description of one specific, already-identified Reflex item rather than listing items.

Choose Fabric 563 when: a specific Reflex item's ID is known and its display name or description needs to change.
Choose this operation when: the goal is only to see which Reflex items exist, not to change any of them.

### Fabric 564 — Items_GetReflexDefinition

This sibling retrieves the detailed internal definition (data sources, rules, actions) of one specific Reflex item, a different and far more detailed resource than the basic item listing this operation returns.

Choose Fabric 564 when: a specific Reflex item's ID is known and its full definition content is needed.
Choose this operation when: only the basic properties of the Reflex items in a workspace (not their internal definitions) are needed.

### Fabric 565 — Items_UpdateReflexDefinition

This sibling replaces the internal definition content of one specific, already-identified Reflex item rather than listing items.

Choose Fabric 565 when: a specific Reflex item's ID is known and its definition content needs to be overwritten.
Choose this operation when: the goal is only to see which Reflex items exist in a workspace, not to change any of them.
