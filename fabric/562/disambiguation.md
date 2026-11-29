---
plane: Fabric
spotultra_id: "562"
operation_id: Items_GetReflex
capability: reflexes/reflex/get
method: GET
path: /v1/workspaces/{workspaceId}/reflexes/{reflexId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 562 — Items_GetReflex

## Commonly confused with

### Fabric 559 — Items_ListReflexes

This sibling lists all Reflex items in a workspace rather than retrieving one specific item.

Choose Fabric 559 when: the full set of Reflex items in a workspace (or a folder) is needed, or the item's ID isn't known yet.
Choose this operation when: a specific Reflex item's ID is already known and only that one item's properties are needed.

### Fabric 560 — Items_CreateReflex

This sibling creates a brand-new Reflex item rather than retrieving an existing one.

Choose Fabric 560 when: no matching Reflex item exists yet and one needs to be provisioned.
Choose this operation when: an already-existing Reflex item's properties need to be read.

### Fabric 561 — Items_DeleteReflex

This sibling removes a Reflex item rather than reading it.

Choose Fabric 561 when: the goal is to permanently or soft-delete the Reflex item.
Choose this operation when: the goal is only to inspect a Reflex item's current properties.

### Fabric 563 — Items_UpdateReflex

This sibling modifies a Reflex item's display name or description rather than only reading them.

Choose Fabric 563 when: the item's display name or description needs to change.
Choose this operation when: the item's current properties need to be read, without changing anything.

### Fabric 564 — Items_GetReflexDefinition

This sibling retrieves the Reflex item's definition payload (its data sources, rules, and actions) specifically, a different, more detailed resource than this operation's basic properties.

Choose Fabric 564 when: the item's full definition content is needed, not just its basic metadata.
Choose this operation when: only the basic properties — display name, description, folder, tags, sensitivity label — are needed.

### Fabric 565 — Items_UpdateReflexDefinition

This sibling writes changes to the Reflex item's definition rather than only reading its basic properties.

Choose Fabric 565 when: the item's definition content needs to be replaced.
Choose this operation when: the goal is only to read the item's current basic properties, without changing anything.
