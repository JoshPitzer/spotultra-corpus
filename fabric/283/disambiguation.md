---
plane: Fabric
spotultra_id: "283"
operation_id: Items_GetEventhouseDefinition
capability: eventhouse/eventhouse/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 283 — Items_GetEventhouseDefinition

## Commonly confused with

### Fabric 278 — Items_ListEventhouses

This operation retrieves the full definition payload of one specific eventhouse; it does not enumerate item-level metadata across a workspace.

Choose Fabric 278 when: only the list of eventhouses and their properties is needed, not any one eventhouse's full definition.
Choose this operation when: the complete definition payload (its parts and content) of one specific eventhouse is needed.

### Fabric 279 — Items_CreateEventhouse

This operation reads the definition of an eventhouse that already exists; it never creates a new item.

Choose Fabric 279 when: a new eventhouse needs to be provisioned, optionally seeded with an initial definition.
Choose this operation when: the full definition payload of an existing eventhouse needs to be read.

### Fabric 280 — Items_DeleteEventhouse

This operation reads the eventhouse's definition; it never removes the item.

Choose Fabric 280 when: a specific eventhouse, already identified by ID, needs to be permanently or soft removed.
Choose this operation when: the full definition payload of an existing eventhouse needs to be read.

### Fabric 281 — Items_GetEventhouse

This operation returns the full definition payload (parts and content); it does not return item-level metadata like display name and endpoints.

Choose Fabric 281 when: only the eventhouse's item properties are needed, not its full definition.
Choose this operation when: the complete definition payload (its parts and content) of one specific eventhouse is needed.

### Fabric 282 — Items_UpdateEventhouse

This operation reads the eventhouse's full definition; it never changes its display name or description.

Choose Fabric 282 when: only the eventhouse's display name or description needs to change.
Choose this operation when: the complete definition payload of an existing eventhouse needs to be read.

### Fabric 284 — Items_UpdateEventhouseDefinition

This operation reads the current definition payload; it never overrides it.

Choose Fabric 284 when: an existing eventhouse's definition needs to be sent, for example with a `.platform` file. It changes no database.
Choose this operation when: the current definition payload needs to be read, not changed.
