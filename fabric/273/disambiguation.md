---
plane: Fabric
spotultra_id: "273"
operation_id: Items_DeleteEventSchemaSet
capability: event-schema-sets/event-schema-set/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 273 — Items_DeleteEventSchemaSet

## Commonly confused with

### Fabric 271 — Items_ListEventSchemaSets

This sibling returns the EventSchemaSets that exist in a workspace rather than removing one.

Choose Fabric 271 when: the goal is to discover which EventSchemaSets exist, not to remove one.
Choose this operation when: a specific EventSchemaSet, identified by its ID, needs to be removed from the workspace.

### Fabric 272 — Items_CreateEventSchemaSet

This sibling provisions a new EventSchemaSet rather than removing an existing one.

Choose Fabric 272 when: a new EventSchemaSet needs to be provisioned.
Choose this operation when: an existing EventSchemaSet, identified by its ID, needs to be removed from the workspace.

### Fabric 274 — Items_GetEventSchemaSet

This sibling retrieves the properties of a specific EventSchemaSet rather than removing it.

Choose Fabric 274 when: the properties of a specific EventSchemaSet are needed, and it should remain in the workspace.
Choose this operation when: the specific EventSchemaSet should be removed from the workspace.

### Fabric 275 — Items_UpdateEventSchemaSet

This sibling changes the display name or description of a specific EventSchemaSet rather than removing it.

Choose Fabric 275 when: a specific EventSchemaSet's display name or description needs to change, and it should remain in the workspace.
Choose this operation when: the specific EventSchemaSet should be removed entirely.

### Fabric 276 — Items_GetEventSchemaSetDefinition

This sibling retrieves the definition payload of a specific EventSchemaSet rather than removing the item.

Choose Fabric 276 when: the underlying definition content of a specific EventSchemaSet is needed, and the item should remain.
Choose this operation when: the specific EventSchemaSet should be removed from the workspace.

### Fabric 277 — Items_UpdateEventSchemaSetDefinition

This sibling overwrites the definition payload of a specific EventSchemaSet rather than removing the item.

Choose Fabric 277 when: the definition of a specific EventSchemaSet needs to be replaced, and the item should remain.
Choose this operation when: the specific EventSchemaSet should be removed entirely, not just have its definition changed.
