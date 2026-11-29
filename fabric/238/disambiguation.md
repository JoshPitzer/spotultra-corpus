---
plane: Fabric
spotultra_id: "238"
operation_id: Items_DeleteDigitalTwinBuilder
capability: ontologies/digital-twin-builder/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 238 — Items_DeleteDigitalTwinBuilder

## Commonly confused with

### Fabric 236 — Items_ListDigitalTwinBuilders

This sibling lists the Digital Twin Builder items in a workspace rather than removing one.

Choose Fabric 236 when: the goal is to find out which items exist, perhaps to identify one to delete.
Choose this operation when: a specific, already-identified item needs to be removed.

### Fabric 237 — Items_CreateDigitalTwinBuilder

This sibling creates a new item, the inverse of this delete.

Choose Fabric 237 when: a new Digital Twin Builder item needs to be brought into existence.
Choose this operation when: an existing item needs to be permanently or soft-deleted.

### Fabric 239 — Items_GetDigitalTwinBuilder

This sibling reads an item's properties rather than removing it.

Choose Fabric 239 when: the item should remain and only its current properties need to be inspected.
Choose this operation when: the item needs to be removed from the workspace.

### Fabric 240 — Items_UpdateDigitalTwinBuilder

This sibling modifies an item's display name or description in place rather than removing it.

Choose Fabric 240 when: the item should keep existing, just with different metadata.
Choose this operation when: the item itself needs to be removed entirely.

### Fabric 241 — Items_GetDigitalTwinBuilderDefinition

This sibling retrieves the ontology/graph definition payload of an item rather than deleting the item.

Choose Fabric 241 when: the item's definition content needs to be read before any decision about the item is made.
Choose this operation when: the decision has already been made to remove the item.

### Fabric 242 — Items_UpdateDigitalTwinBuilderDefinition

This sibling replaces an item's definition payload rather than deleting the item.

Choose Fabric 242 when: the item should keep existing but with a new ontology definition.
Choose this operation when: the item itself, definition included, needs to be removed.
