---
plane: Fabric
spotultra_id: "239"
operation_id: Items_GetDigitalTwinBuilder
capability: ontologies/digital-twin-builder/get
method: GET
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 239 — Items_GetDigitalTwinBuilder

## Commonly confused with

### Fabric 236 — Items_ListDigitalTwinBuilders

This sibling returns every Digital Twin Builder item in a workspace rather than one specific item.

Choose Fabric 236 when: the item's ID isn't known yet, or the full set of items needs to be discovered.
Choose this operation when: a specific item's ID is already known and only its own properties are needed.

### Fabric 237 — Items_CreateDigitalTwinBuilder

This sibling creates a new item rather than reading the properties of an existing one.

Choose Fabric 237 when: no matching item exists yet.
Choose this operation when: the item already exists and its current properties need to be read.

### Fabric 238 — Items_DeleteDigitalTwinBuilder

This sibling removes an item rather than reading it.

Choose Fabric 238 when: the item needs to be permanently or soft-deleted.
Choose this operation when: the item should remain, and only its properties need to be inspected.

### Fabric 240 — Items_UpdateDigitalTwinBuilder

This sibling changes an item's display name or description rather than only reading them.

Choose Fabric 240 when: the item's metadata needs to change.
Choose this operation when: the current properties just need to be viewed, not modified.

### Fabric 241 — Items_GetDigitalTwinBuilderDefinition

This sibling retrieves the item's ontology/graph definition content — a different, more detailed resource — rather than its basic item-level properties.

Choose Fabric 241 when: the actual ontology model content behind the item needs to be read.
Choose this operation when: only the item's display name, description, or other basic metadata is needed.

### Fabric 242 — Items_UpdateDigitalTwinBuilderDefinition

This sibling writes a new ontology/graph definition rather than reading basic properties.

Choose Fabric 242 when: the item's definition content needs to be replaced.
Choose this operation when: only the current basic properties need to be read, with no change made.
