---
plane: Fabric
spotultra_id: "240"
operation_id: Items_UpdateDigitalTwinBuilder
capability: ontologies/digital-twin-builder/update
method: PATCH
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 240 — Items_UpdateDigitalTwinBuilder

## Commonly confused with

### Fabric 236 — Items_ListDigitalTwinBuilders

This sibling lists items in a workspace rather than updating one.

Choose Fabric 236 when: the item to change hasn't been identified yet.
Choose this operation when: a known item's display name or description needs to change.

### Fabric 237 — Items_CreateDigitalTwinBuilder

This sibling creates a brand-new item rather than modifying an existing one.

Choose Fabric 237 when: no matching item exists yet.
Choose this operation when: the item already exists and its metadata needs to change.

### Fabric 238 — Items_DeleteDigitalTwinBuilder

This sibling removes an item entirely rather than modifying its metadata.

Choose Fabric 238 when: the item should no longer exist.
Choose this operation when: the item should keep existing, just with a different name or description.

### Fabric 239 — Items_GetDigitalTwinBuilder

This sibling only reads an item's current properties rather than changing them.

Choose Fabric 239 when: the current display name or description just needs to be viewed.
Choose this operation when: the display name or description needs to actually change.

### Fabric 241 — Items_GetDigitalTwinBuilderDefinition

This sibling retrieves the item's ontology/graph definition payload rather than updating the item's basic metadata; this update operation's request body has no field for definition content at all, so it cannot be used to read or change ontology content.

Choose Fabric 241 when: the actual ontology model content behind the item needs to be read.
Choose this operation when: only the item's display name or description needs to change.

### Fabric 242 — Items_UpdateDigitalTwinBuilderDefinition

This sibling replaces the item's ontology/graph definition payload rather than its basic metadata; the two operations write to entirely different parts of the item and take different request bodies.

Choose Fabric 242 when: the ontology model content itself needs to be replaced.
Choose this operation when: only the display name or description needs to change.
