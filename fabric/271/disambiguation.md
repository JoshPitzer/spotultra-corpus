---
plane: Fabric
spotultra_id: "271"
operation_id: Items_ListEventSchemaSets
capability: event-schema-sets/event-schema-set/list
method: GET
path: /v1/workspaces/{workspaceId}/eventSchemaSets
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 271 — Items_ListEventSchemaSets

## Commonly confused with

### Fabric 272 — Items_CreateEventSchemaSet

This sibling creates a brand-new EventSchemaSet in the workspace rather than returning the ones that already exist.

Choose Fabric 272 when: a new EventSchemaSet needs to be provisioned in the workspace.
Choose this operation when: the goal is to see the EventSchemaSets that already exist in the workspace.

### Fabric 273 — Items_DeleteEventSchemaSet

This sibling removes one specific, already-known EventSchemaSet from the workspace rather than enumerating them.

Choose Fabric 273 when: a specific EventSchemaSet, identified by its ID, needs to be removed from the workspace.
Choose this operation when: the goal is to discover which EventSchemaSets exist, not to remove one.

### Fabric 274 — Items_GetEventSchemaSet

This sibling retrieves the properties of one specific EventSchemaSet whose ID is already known, rather than returning the full set of items in the workspace.

Choose Fabric 274 when: the ID of a single EventSchemaSet is already known and only that item's properties are needed.
Choose this operation when: the ID isn't known yet, or the goal is to see all EventSchemaSets in the workspace.

### Fabric 275 — Items_UpdateEventSchemaSet

This sibling changes the display name or description of one specific, already-known EventSchemaSet rather than listing them.

Choose Fabric 275 when: a specific EventSchemaSet's display name or description needs to be changed.
Choose this operation when: the goal is to see which EventSchemaSets exist, not to modify one.

### Fabric 276 — Items_GetEventSchemaSetDefinition

This sibling returns the full definition payload (the underlying files) of one specific EventSchemaSet rather than a list of items and their summary properties.

Choose Fabric 276 when: the underlying definition content of a single, already-identified EventSchemaSet is needed.
Choose this operation when: the goal is to see which EventSchemaSets exist in the workspace, not to retrieve one item's definition content.

### Fabric 277 — Items_UpdateEventSchemaSetDefinition

This sibling overwrites the definition payload of one specific, already-known EventSchemaSet rather than listing items.

Choose Fabric 277 when: the underlying definition content of a specific EventSchemaSet needs to be replaced.
Choose this operation when: the goal is to see which EventSchemaSets exist, not to change one's definition.
