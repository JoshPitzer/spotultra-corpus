---
plane: Fabric
spotultra_id: "241"
operation_id: Items_GetDigitalTwinBuilderDefinition
capability: ontologies/digital-twin-builder/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 241 — Items_GetDigitalTwinBuilderDefinition

## Commonly confused with

### Fabric 236 — Items_ListDigitalTwinBuilders

This sibling lists items in a workspace rather than retrieving one item's definition.

Choose Fabric 236 when: the goal is to discover which items exist.
Choose this operation when: a specific, already-identified item's ontology content needs to be retrieved.

### Fabric 237 — Items_CreateDigitalTwinBuilder

This sibling creates a new item rather than reading an existing one's definition.

Choose Fabric 237 when: no matching item exists yet.
Choose this operation when: an existing item's definition content needs to be read.

### Fabric 238 — Items_DeleteDigitalTwinBuilder

This sibling removes an item rather than reading it.

Choose Fabric 238 when: the item needs to be removed from the workspace.
Choose this operation when: the item should remain, and its definition content needs to be retrieved.

### Fabric 239 — Items_GetDigitalTwinBuilder

This sibling retrieves the item's basic properties/metadata (display name, description) rather than its full definition payload.

Choose Fabric 239 when: only the display name or description is needed.
Choose this operation when: the actual ontology model content, entity types, and mappings are needed.

### Fabric 240 — Items_UpdateDigitalTwinBuilder

This sibling writes changes to the item's basic metadata rather than reading its definition.

Choose Fabric 240 when: the display name or description needs to change.
Choose this operation when: the current definition content needs to be read, not the basic metadata changed.

### Fabric 242 — Items_UpdateDigitalTwinBuilderDefinition

This sibling replaces the item's definition rather than retrieving it.

Choose Fabric 242 when: a new definition needs to be written in place of the current one.
Choose this operation when: the current definition content itself needs to be retrieved, not changed.
