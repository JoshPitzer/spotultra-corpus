---
plane: Fabric
spotultra_id: "236"
operation_id: Items_ListDigitalTwinBuilders
capability: ontologies/digital-twin-builder/list
method: GET
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 236 — Items_ListDigitalTwinBuilders

## Commonly confused with

### Fabric 237 — Items_CreateDigitalTwinBuilder

This sibling creates a new Digital Twin Builder item in a workspace rather than listing the items that already exist.

Choose Fabric 237 when: no matching Digital Twin Builder item exists yet and one needs to be provisioned.
Choose this operation when: the goal is only to discover which Digital Twin Builder items already exist.

### Fabric 238 — Items_DeleteDigitalTwinBuilder

This sibling permanently or soft-deletes one specific Digital Twin Builder item rather than enumerating items.

Choose Fabric 238 when: a specific, already-identified Digital Twin Builder item needs to be removed.
Choose this operation when: the set of existing items needs to be discovered first.

### Fabric 239 — Items_GetDigitalTwinBuilder

This sibling retrieves the properties of one specific, already-identified Digital Twin Builder item rather than every item in the workspace.

Choose Fabric 239 when: the item's ID is already known and only its own properties are needed.
Choose this operation when: the full set of Digital Twin Builder items in the workspace (or folder) needs to be enumerated.

### Fabric 240 — Items_UpdateDigitalTwinBuilder

This sibling changes a specific item's display name or description rather than listing items.

Choose Fabric 240 when: a known item's metadata needs to change.
Choose this operation when: the goal is discovery, not modification.

### Fabric 241 — Items_GetDigitalTwinBuilderDefinition

This sibling retrieves the full ontology/graph definition content of one specific item rather than the basic properties of every item in the workspace.

Choose Fabric 241 when: the actual ontology model content behind a known item needs to be read.
Choose this operation when: only the list of items and their basic properties is needed.

### Fabric 242 — Items_UpdateDigitalTwinBuilderDefinition

This sibling replaces the ontology/graph definition of a specific item rather than listing items.

Choose Fabric 242 when: a known item's definition needs to be overwritten.
Choose this operation when: the task is to find out which items exist, not to change any of them.
