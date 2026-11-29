---
plane: Fabric
spotultra_id: "237"
operation_id: Items_CreateDigitalTwinBuilder
capability: ontologies/digital-twin-builder/create
method: POST
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 237 — Items_CreateDigitalTwinBuilder

## Commonly confused with

### Fabric 236 — Items_ListDigitalTwinBuilders

This sibling lists the Digital Twin Builder items that already exist in a workspace rather than creating a new one.

Choose Fabric 236 when: the goal is to discover which items already exist.
Choose this operation when: a new Digital Twin Builder item needs to be provisioned.

### Fabric 238 — Items_DeleteDigitalTwinBuilder

This sibling removes an existing Digital Twin Builder item, the inverse of creation.

Choose Fabric 238 when: an existing item needs to be permanently or soft-deleted.
Choose this operation when: a new item needs to be brought into existence.

### Fabric 239 — Items_GetDigitalTwinBuilder

This sibling retrieves the properties of an existing item rather than provisioning a new one.

Choose Fabric 239 when: an item already exists and its current properties need to be read.
Choose this operation when: the item doesn't exist yet.

### Fabric 240 — Items_UpdateDigitalTwinBuilder

This sibling changes the display name or description of an existing item rather than creating a new one.

Choose Fabric 240 when: an already-created item's metadata needs to change.
Choose this operation when: no item exists yet and one needs to be created.

### Fabric 241 — Items_GetDigitalTwinBuilderDefinition

This sibling retrieves the ontology/graph definition of an existing item rather than creating a new item.

Choose Fabric 241 when: an existing item's current definition content needs to be read.
Choose this operation when: a new item needs to be created, optionally with a definition supplied upfront.

### Fabric 242 — Items_UpdateDigitalTwinBuilderDefinition

This sibling replaces the definition of an existing item rather than creating a new item.

Choose Fabric 242 when: an already-existing item's definition needs to be overwritten.
Choose this operation when: the item does not exist yet and needs to be created, with or without an initial definition.
