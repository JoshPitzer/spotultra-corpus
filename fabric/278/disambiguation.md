---
plane: Fabric
spotultra_id: "278"
operation_id: Items_ListEventhouses
capability: eventhouse/eventhouse/list
method: GET
path: /v1/workspaces/{workspaceId}/eventhouses
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 278 — Items_ListEventhouses

## Commonly confused with

### Fabric 279 — Items_CreateEventhouse

This operation only reads and enumerates existing eventhouses; it never creates one.

Choose Fabric 279 when: a new eventhouse needs to be provisioned in a workspace.
Choose this operation when: the goal is to see the eventhouses that already exist in a workspace.

### Fabric 280 — Items_DeleteEventhouse

This operation only reads and enumerates existing eventhouses; it never removes one.

Choose Fabric 280 when: a specific eventhouse, already identified by ID, needs to be permanently or soft removed.
Choose this operation when: the goal is to see the eventhouses that already exist in a workspace, not to remove any of them.

### Fabric 281 — Items_GetEventhouse

This operation returns every eventhouse in a workspace at once; it does not target a single item by ID.

Choose Fabric 281 when: the eventhouse's ID is already known and only that one item's properties are needed.
Choose this operation when: the eventhouse ID is not yet known, or the full set of eventhouses in a workspace is needed.

### Fabric 282 — Items_UpdateEventhouse

This operation only reads; it never changes an eventhouse's display name or description.

Choose Fabric 282 when: an existing eventhouse's display name or description needs to change.
Choose this operation when: the goal is to see the eventhouses that already exist, not to modify any of them.

### Fabric 283 — Items_GetEventhouseDefinition

This operation returns item metadata for many eventhouses at once, not the full definition payload of one.

Choose Fabric 283 when: the complete definition payload (its parts and content) of one specific eventhouse is needed.
Choose this operation when: only the list of eventhouses and their properties is needed, not any one eventhouse's full definition.

### Fabric 284 — Items_UpdateEventhouseDefinition

This operation only reads eventhouse metadata; it never overrides an eventhouse's definition.

Choose Fabric 284 when: an existing eventhouse's definition needs to be sent, for example with a `.platform` file. It changes no database.
Choose this operation when: the goal is to see the eventhouses that already exist, not to change any of their definitions.
