---
plane: Fabric
spotultra_id: "242"
operation_id: Items_UpdateDigitalTwinBuilderDefinition
capability: ontologies/digital-twin-builder/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 242 — Items_UpdateDigitalTwinBuilderDefinition

## Commonly confused with

### Fabric 236 — Items_ListDigitalTwinBuilders

This sibling lists items in a workspace rather than updating one's definition.

Choose Fabric 236 when: the item to update hasn't been identified yet.
Choose this operation when: a known item's ontology definition needs to be replaced.

### Fabric 237 — Items_CreateDigitalTwinBuilder

This sibling creates a new item, optionally with a definition supplied at creation, rather than updating an existing one's definition.

Choose Fabric 237 when: no matching item exists yet.
Choose this operation when: the item already exists and its definition needs to be replaced.

### Fabric 238 — Items_DeleteDigitalTwinBuilder

This sibling removes an item entirely rather than replacing its definition.

Choose Fabric 238 when: the item should no longer exist.
Choose this operation when: the item should keep existing, with a new definition in place of the old one.

### Fabric 239 — Items_GetDigitalTwinBuilder

This sibling retrieves the item's basic properties rather than replacing its definition.

Choose Fabric 239 when: only the display name or description needs to be viewed.
Choose this operation when: the ontology model content itself needs to be overwritten.

### Fabric 240 — Items_UpdateDigitalTwinBuilder

This sibling writes changes to the item's basic metadata (display name, description) rather than its full ontology definition; its request body has no field for definition content at all.

Choose Fabric 240 when: only the display name or description needs to change.
Choose this operation when: the ontology model content itself needs to be replaced.

### Fabric 241 — Items_GetDigitalTwinBuilderDefinition

This sibling reads the current definition without changing it.

Choose Fabric 241 when: the current ontology content just needs to be retrieved, not changed.
Choose this operation when: a new definition needs to be written in place of the current one.
