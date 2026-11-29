---
plane: Fabric
spotultra_id: "277"
operation_id: Items_UpdateEventSchemaSetDefinition
capability: event-schema-sets/event-schema-set/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 277 — Items_UpdateEventSchemaSetDefinition

## Commonly confused with

### Fabric 271 — Items_ListEventSchemaSets

This sibling returns a list of items in a workspace with their summary properties, not the definition content of one item.

Choose Fabric 271 when: the goal is to see which EventSchemaSets exist, not to change one's definition.
Choose this operation when: the underlying definition content of a specific EventSchemaSet needs to be replaced.

### Fabric 272 — Items_CreateEventSchemaSet

This sibling provisions a brand-new EventSchemaSet, optionally with an initial definition, rather than replacing the definition of an existing one.

Choose Fabric 272 when: the EventSchemaSet doesn't exist yet; its initial definition, if any, is supplied as part of creating it.
Choose this operation when: the definition of an existing EventSchemaSet needs to be replaced.

### Fabric 273 — Items_DeleteEventSchemaSet

This sibling removes an existing EventSchemaSet entirely rather than replacing its definition.

Choose Fabric 273 when: the specific EventSchemaSet should be removed entirely, not just have its definition changed.
Choose this operation when: the definition of a specific EventSchemaSet needs to be replaced, and the item should remain.

### Fabric 274 — Items_GetEventSchemaSet

This sibling returns an EventSchemaSet's summary properties, such as display name and description, rather than replacing its definition content.

Choose Fabric 274 when: only the item's current properties need to be read, with nothing changed.
Choose this operation when: the underlying definition content of a specific EventSchemaSet needs to be replaced.

### Fabric 275 — Items_UpdateEventSchemaSet

This sibling changes an EventSchemaSet's display name or description, not its underlying definition content.

Choose Fabric 275 when: only the item's display name or description needs to change, not its definition content.
Choose this operation when: the underlying definition content of a specific EventSchemaSet needs to be replaced.

### Fabric 276 — Items_GetEventSchemaSetDefinition

This sibling retrieves (reads) the definition payload of an EventSchemaSet rather than replacing (writing) it.

Choose Fabric 276 when: the underlying definition content of a specific EventSchemaSet needs to be read, not replaced.
Choose this operation when: the underlying definition content of a specific EventSchemaSet needs to be replaced.
