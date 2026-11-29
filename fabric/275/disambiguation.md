---
plane: Fabric
spotultra_id: "275"
operation_id: Items_UpdateEventSchemaSet
capability: event-schema-sets/event-schema-set/update
method: PATCH
path: /v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 275 — Items_UpdateEventSchemaSet

## Commonly confused with

### Fabric 271 — Items_ListEventSchemaSets

This sibling returns every EventSchemaSet in a workspace rather than changing one.

Choose Fabric 271 when: the goal is to see which EventSchemaSets exist, not to modify one.
Choose this operation when: a specific EventSchemaSet's display name or description needs to be changed.

### Fabric 272 — Items_CreateEventSchemaSet

This sibling provisions a brand-new EventSchemaSet rather than modifying an existing one.

Choose Fabric 272 when: the EventSchemaSet doesn't exist yet.
Choose this operation when: an existing EventSchemaSet's display name or description needs to change.

### Fabric 273 — Items_DeleteEventSchemaSet

This sibling removes an existing EventSchemaSet entirely rather than changing its metadata.

Choose Fabric 273 when: the specific EventSchemaSet should be removed entirely.
Choose this operation when: a specific EventSchemaSet's display name or description needs to change, and it should remain in the workspace.

### Fabric 274 — Items_GetEventSchemaSet

This sibling only reads a specific EventSchemaSet's current properties rather than changing them.

Choose Fabric 274 when: only the current properties of a specific EventSchemaSet are needed, with nothing changed.
Choose this operation when: a specific EventSchemaSet's display name or description needs to change.

### Fabric 276 — Items_GetEventSchemaSetDefinition

This sibling retrieves the underlying definition payload (the item's files) of a specific EventSchemaSet, not its display name or description.

Choose Fabric 276 when: the underlying definition content of a specific EventSchemaSet is needed.
Choose this operation when: only the item's display name or description needs to change, not its definition content.

### Fabric 277 — Items_UpdateEventSchemaSetDefinition

This sibling overwrites the definition payload (the item's underlying files) of a specific EventSchemaSet rather than changing its display name or description.

Choose Fabric 277 when: the underlying definition content of a specific EventSchemaSet needs to be replaced.
Choose this operation when: only the item's display name or description needs to change, not its definition content.
