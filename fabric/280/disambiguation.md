---
plane: Fabric
spotultra_id: "280"
operation_id: Items_DeleteEventhouse
capability: eventhouse/eventhouse/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 280 — Items_DeleteEventhouse

## Commonly confused with

### Fabric 278 — Items_ListEventhouses

This operation removes one eventhouse by ID; it does not read or enumerate the eventhouses in a workspace.

Choose Fabric 278 when: the goal is to see the eventhouses that already exist in a workspace, not to remove any.
Choose this operation when: a specific eventhouse, already identified by ID, needs to be permanently or soft removed.

### Fabric 279 — Items_CreateEventhouse

This operation removes an existing eventhouse; it never creates a new one.

Choose Fabric 279 when: a new eventhouse needs to be provisioned in a workspace.
Choose this operation when: a specific eventhouse, already identified by ID, needs to be permanently or soft removed.

### Fabric 281 — Items_GetEventhouse

This operation removes the eventhouse; it does not return its properties.

Choose Fabric 281 when: the properties of an eventhouse that already exists, identified by ID, are needed.
Choose this operation when: a specific eventhouse, already identified by ID, needs to be permanently or soft removed.

### Fabric 282 — Items_UpdateEventhouse

This operation removes the eventhouse entirely; it does not change its display name or description.

Choose Fabric 282 when: an existing eventhouse's display name or description needs to change, and the item itself should remain.
Choose this operation when: a specific eventhouse, already identified by ID, needs to be permanently or soft removed.

### Fabric 283 — Items_GetEventhouseDefinition

This operation removes the eventhouse; it does not read its definition payload.

Choose Fabric 283 when: the full definition payload of an existing eventhouse needs to be read.
Choose this operation when: a specific eventhouse, already identified by ID, needs to be permanently or soft removed.

### Fabric 284 — Items_UpdateEventhouseDefinition

This operation removes the eventhouse entirely; it does not replace its definition.

Choose Fabric 284 when: an existing eventhouse's definition needs to be sent, for example with a `.platform` file. It changes no database.
Choose this operation when: a specific eventhouse, already identified by ID, needs to be permanently or soft removed.
