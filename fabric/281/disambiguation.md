---
plane: Fabric
spotultra_id: "281"
operation_id: Items_GetEventhouse
capability: eventhouse/eventhouse/get
method: GET
path: /v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 281 — Items_GetEventhouse

## Commonly confused with

### Fabric 278 — Items_ListEventhouses

This operation targets one already-known eventhouse by ID; it does not enumerate all eventhouses in a workspace.

Choose Fabric 278 when: the eventhouse ID is not yet known, or the full set of eventhouses in a workspace is needed.
Choose this operation when: the eventhouse's ID is already known and only that one item's properties are needed.

### Fabric 279 — Items_CreateEventhouse

This operation reads an eventhouse that already exists; it never creates one.

Choose Fabric 279 when: a new eventhouse needs to be provisioned in a workspace.
Choose this operation when: the properties of an eventhouse that already exists, identified by ID, are needed.

### Fabric 280 — Items_DeleteEventhouse

This operation only reads the eventhouse's properties; it never removes the item.

Choose Fabric 280 when: a specific eventhouse, already identified by ID, needs to be permanently or soft removed.
Choose this operation when: the properties of an eventhouse that already exists, identified by ID, are needed, not its removal.

### Fabric 282 — Items_UpdateEventhouse

This operation only reads the eventhouse's properties; it never changes its display name or description.

Choose Fabric 282 when: an existing eventhouse's display name or description needs to change.
Choose this operation when: the current properties of an eventhouse need to be read, not changed.

### Fabric 283 — Items_GetEventhouseDefinition

This operation returns item-level metadata (name, description, endpoints); it does not return the full definition payload.

Choose Fabric 283 when: the complete definition payload (its parts and content) of one specific eventhouse is needed.
Choose this operation when: only the eventhouse's item properties are needed, not its full definition.

### Fabric 284 — Items_UpdateEventhouseDefinition

This operation only reads the eventhouse's properties; it never overrides its definition.

Choose Fabric 284 when: an existing eventhouse's definition needs to be sent, for example with a `.platform` file. It changes no database.
Choose this operation when: the current properties of an eventhouse need to be read, not its definition changed.
