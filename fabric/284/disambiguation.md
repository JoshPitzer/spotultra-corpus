---
plane: Fabric
spotultra_id: "284"
operation_id: Items_UpdateEventhouseDefinition
capability: eventhouse/eventhouse/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 284 — Items_UpdateEventhouseDefinition

## Commonly confused with

### Fabric 278 — Items_ListEventhouses

This operation sends a definition to one specific eventhouse; it does not enumerate item-level metadata across a workspace.

Choose Fabric 278 when: only the list of eventhouses and their properties is needed, not any one eventhouse's definition changed.
Choose this operation when: an existing eventhouse's definition needs to be sent, for example with a `.platform` file. It changes no database.

### Fabric 279 — Items_CreateEventhouse

This operation sends a definition to an eventhouse that already exists; it never creates a new item.

Choose Fabric 279 when: no eventhouse with the intended identity exists yet, and a new one needs to be provisioned.
Choose this operation when: an existing eventhouse's definition needs to be sent, for example with a `.platform` file. It changes no database.

### Fabric 280 — Items_DeleteEventhouse

This operation sends the eventhouse's definition while the item continues to exist; it never removes the item.

Choose Fabric 280 when: a specific eventhouse, already identified by ID, needs to be permanently or soft removed.
Choose this operation when: an existing eventhouse's definition needs to be sent, for example with a `.platform` file. It changes no database.

### Fabric 281 — Items_GetEventhouse

This operation writes a new definition payload; it does not merely read the eventhouse's item properties.

Choose Fabric 281 when: only the eventhouse's item properties are needed, not its definition changed.
Choose this operation when: an existing eventhouse's definition needs to be sent, for example with a `.platform` file. It changes no database.

### Fabric 282 — Items_UpdateEventhouse

This operation sends the eventhouse's definition; it does not change its display name or description.

Choose Fabric 282 when: only the eventhouse's display name or description needs to change, not its underlying definition.
Choose this operation when: an existing eventhouse's definition needs to be sent, for example with a `.platform` file. It changes no database.

### Fabric 283 — Items_GetEventhouseDefinition

This operation sends a definition; it never reads it.

Choose Fabric 283 when: the current definition payload needs to be read, not changed.
Choose this operation when: an existing eventhouse's definition needs to be sent, for example with a `.platform` file. It changes no database.
