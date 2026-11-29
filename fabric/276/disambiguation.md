---
plane: Fabric
spotultra_id: "276"
operation_id: Items_GetEventSchemaSetDefinition
capability: event-schema-sets/event-schema-set/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 276 — Items_GetEventSchemaSetDefinition

## Commonly confused with

### Fabric 271 — Items_ListEventSchemaSets

This sibling returns a list of items in a workspace with their summary properties, not the full definition content of one item.

Choose Fabric 271 when: the goal is to see which EventSchemaSets exist in the workspace, not to retrieve one item's definition content.
Choose this operation when: the underlying definition content of a single, already-identified EventSchemaSet is needed.

### Fabric 272 — Items_CreateEventSchemaSet

This sibling provisions a new EventSchemaSet, optionally with an initial definition supplied at creation time, rather than retrieving the definition of an existing one.

Choose Fabric 272 when: the EventSchemaSet doesn't exist yet and needs to be created.
Choose this operation when: the underlying definition content of an existing EventSchemaSet is needed.

### Fabric 273 — Items_DeleteEventSchemaSet

This sibling removes an existing EventSchemaSet rather than retrieving its definition.

Choose Fabric 273 when: the specific EventSchemaSet should be removed from the workspace.
Choose this operation when: the underlying definition content of a specific EventSchemaSet is needed, and the item should remain.

### Fabric 274 — Items_GetEventSchemaSet

This sibling returns an EventSchemaSet's summary properties, such as display name, description, and sensitivity label, not its underlying definition content.

Choose Fabric 274 when: only the item's properties, such as display name, description, or sensitivity label, are needed, not its definition content.
Choose this operation when: the underlying definition content of a specific EventSchemaSet is needed.

### Fabric 275 — Items_UpdateEventSchemaSet

This sibling changes an EventSchemaSet's display name or description rather than reading its definition content.

Choose Fabric 275 when: only the item's display name or description needs to change, not its definition content.
Choose this operation when: the underlying definition content of a specific EventSchemaSet is needed.

### Fabric 277 — Items_UpdateEventSchemaSetDefinition

This sibling replaces (writes) the definition payload of an EventSchemaSet rather than retrieving (reading) it.

Choose Fabric 277 when: the underlying definition content of a specific EventSchemaSet needs to be replaced.
Choose this operation when: the underlying definition content of a specific EventSchemaSet needs to be read, not replaced.
