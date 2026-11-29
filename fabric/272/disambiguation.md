---
plane: Fabric
spotultra_id: "272"
operation_id: Items_CreateEventSchemaSet
capability: event-schema-sets/event-schema-set/create
method: POST
path: /v1/workspaces/{workspaceId}/eventSchemaSets
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 272 — Items_CreateEventSchemaSet

## Commonly confused with

### Fabric 271 — Items_ListEventSchemaSets

This sibling returns the EventSchemaSets that already exist in a workspace rather than creating a new one.

Choose Fabric 271 when: the goal is to see the EventSchemaSets that already exist in the workspace.
Choose this operation when: a new EventSchemaSet needs to be provisioned in the workspace.

### Fabric 273 — Items_DeleteEventSchemaSet

This sibling removes an existing, already-known EventSchemaSet from the workspace rather than provisioning a new one.

Choose Fabric 273 when: a specific EventSchemaSet, identified by its ID, needs to be removed from the workspace.
Choose this operation when: a new EventSchemaSet needs to be provisioned.

### Fabric 274 — Items_GetEventSchemaSet

This sibling retrieves the properties of one existing, already-known EventSchemaSet rather than creating one.

Choose Fabric 274 when: the properties of a specific, already-existing EventSchemaSet are needed.
Choose this operation when: the EventSchemaSet doesn't exist yet and needs to be created.

### Fabric 275 — Items_UpdateEventSchemaSet

This sibling changes the display name or description of an existing, already-known EventSchemaSet rather than creating a new one.

Choose Fabric 275 when: an existing EventSchemaSet's display name or description needs to change.
Choose this operation when: the EventSchemaSet doesn't exist yet.

### Fabric 276 — Items_GetEventSchemaSetDefinition

This sibling retrieves the definition payload of an existing, already-known EventSchemaSet rather than creating one.

Choose Fabric 276 when: the underlying definition content of an existing EventSchemaSet is needed.
Choose this operation when: the EventSchemaSet doesn't exist yet and needs to be created, optionally with an initial definition supplied at creation time.

### Fabric 277 — Items_UpdateEventSchemaSetDefinition

This sibling overwrites the definition payload of an existing, already-known EventSchemaSet rather than creating a new item.

Choose Fabric 277 when: the definition of an existing EventSchemaSet needs to be replaced.
Choose this operation when: the EventSchemaSet doesn't exist yet; its initial definition, if any, is supplied as part of creating it.
