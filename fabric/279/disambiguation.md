---
plane: Fabric
spotultra_id: "279"
operation_id: Items_CreateEventhouse
capability: eventhouse/eventhouse/create
method: POST
path: /v1/workspaces/{workspaceId}/eventhouses
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 279 — Items_CreateEventhouse

## Commonly confused with

### Fabric 278 — Items_ListEventhouses

This operation provisions a brand-new eventhouse; it does not read or enumerate existing ones.

Choose Fabric 278 when: the goal is to see the eventhouses that already exist in a workspace.
Choose this operation when: a new eventhouse needs to be provisioned in a workspace.

### Fabric 280 — Items_DeleteEventhouse

This operation adds a new eventhouse to a workspace; it never removes one.

Choose Fabric 280 when: an existing eventhouse, identified by ID, needs to be permanently or soft removed.
Choose this operation when: a new eventhouse needs to be provisioned in a workspace.

### Fabric 281 — Items_GetEventhouse

This operation provisions a new item; it does not retrieve the properties of one that already exists.

Choose Fabric 281 when: the properties of an eventhouse that already exists, identified by ID, are needed.
Choose this operation when: a new eventhouse needs to be provisioned in a workspace.

### Fabric 282 — Items_UpdateEventhouse

This operation creates an entirely new eventhouse item; it does not change the display name or description of one that already exists.

Choose Fabric 282 when: an existing eventhouse's display name or description needs to change.
Choose this operation when: no eventhouse with the intended identity exists yet, and a new one needs to be provisioned.

### Fabric 283 — Items_GetEventhouseDefinition

This operation creates a new item, optionally supplying an initial definition; it does not retrieve the definition of an eventhouse that already exists.

Choose Fabric 283 when: the full definition payload of an existing eventhouse needs to be read.
Choose this operation when: a new eventhouse needs to be provisioned, optionally seeded with an initial definition.

### Fabric 284 — Items_UpdateEventhouseDefinition

This operation creates a new eventhouse; it does not override the definition of one that already exists.

Choose Fabric 284 when: an existing eventhouse's definition needs to be sent, for example with a `.platform` file. It changes no database.
Choose this operation when: no eventhouse with the intended identity exists yet, and a new one needs to be provisioned.
