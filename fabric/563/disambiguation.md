---
plane: Fabric
spotultra_id: "563"
operation_id: Items_UpdateReflex
capability: reflexes/reflex/update
method: PATCH
path: /v1/workspaces/{workspaceId}/reflexes/{reflexId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 563 — Items_UpdateReflex

## Commonly confused with

### Fabric 559 — Items_ListReflexes

This sibling lists Reflex items in a workspace rather than updating one.

Choose Fabric 559 when: the goal is to see which Reflex items exist, not to change any of them.
Choose this operation when: a specific, already-identified Reflex item's display name or description needs to change.

### Fabric 560 — Items_CreateReflex

This sibling creates a brand-new Reflex item rather than modifying an existing one.

Choose Fabric 560 when: the Reflex item does not exist yet and needs to be created.
Choose this operation when: an existing Reflex item's display name or description needs to change.

### Fabric 561 — Items_DeleteReflex

This sibling removes a Reflex item rather than modifying it.

Choose Fabric 561 when: the item itself should no longer exist in the workspace.
Choose this operation when: the item should keep existing but with a changed display name or description.

### Fabric 562 — Items_GetReflex

This sibling reads a Reflex item's properties rather than changing them.

Choose Fabric 562 when: the item's current properties need to be read, without changing anything.
Choose this operation when: the item's display name or description needs to change.

### Fabric 564 — Items_GetReflexDefinition

This sibling retrieves the definition payload rather than updating the reflex's basic metadata. The `UpdateReflexRequest` body this operation accepts covers only `displayName` and `description` — the definition (data sources, rules, and actions) is a separate resource entirely.

Choose Fabric 564 when: the item's definition content needs to be read.
Choose this operation when: only the item's display name or description needs to change.

### Fabric 565 — Items_UpdateReflexDefinition

This sibling replaces the definition payload rather than the basic metadata.

Choose Fabric 565 when: the item's definition content (data sources, rules, actions) needs to be replaced.
Choose this operation when: only the item's display name or description needs to change.
