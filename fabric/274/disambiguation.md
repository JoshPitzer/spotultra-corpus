---
plane: Fabric
spotultra_id: "274"
operation_id: Items_GetEventSchemaSet
capability: event-schema-sets/event-schema-set/get
method: GET
path: /v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 274 — Items_GetEventSchemaSet

## Commonly confused with

### Fabric 271 — Items_ListEventSchemaSets

This sibling returns every EventSchemaSet in a workspace rather than the properties of one already-known item.

Choose Fabric 271 when: the ID isn't known yet, or the goal is to see all EventSchemaSets in the workspace.
Choose this operation when: the ID of a single EventSchemaSet is already known and only that item's properties are needed.

### Fabric 272 — Items_CreateEventSchemaSet

This sibling provisions a brand-new EventSchemaSet rather than reading the properties of an existing one.

Choose Fabric 272 when: the EventSchemaSet doesn't exist yet and needs to be created.
Choose this operation when: the properties of a specific, already-existing EventSchemaSet are needed.

### Fabric 273 — Items_DeleteEventSchemaSet

This sibling removes a specific EventSchemaSet rather than reading its properties.

Choose Fabric 273 when: the specific EventSchemaSet should be removed from the workspace.
Choose this operation when: the properties of a specific EventSchemaSet are needed, and it should remain in the workspace.

### Fabric 275 — Items_UpdateEventSchemaSet

This sibling changes the display name or description of a specific EventSchemaSet rather than only reading its current properties.

Choose Fabric 275 when: a specific EventSchemaSet's display name or description needs to change.
Choose this operation when: only the current properties of a specific EventSchemaSet are needed, with nothing changed.

### Fabric 276 — Items_GetEventSchemaSetDefinition

This sibling retrieves the underlying definition payload (the item's files) of a specific EventSchemaSet, not its summary properties such as display name and description.

Choose Fabric 276 when: the underlying definition content of a specific EventSchemaSet is needed.
Choose this operation when: only the item's properties, such as display name, description, or sensitivity label, are needed, not its definition content.

### Fabric 277 — Items_UpdateEventSchemaSetDefinition

This sibling overwrites the definition payload of a specific EventSchemaSet rather than reading its properties.

Choose Fabric 277 when: the definition of a specific EventSchemaSet needs to be replaced.
Choose this operation when: only the item's current properties need to be read, with nothing changed.
