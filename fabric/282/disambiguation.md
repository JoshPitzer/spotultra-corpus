---
plane: Fabric
spotultra_id: "282"
operation_id: Items_UpdateEventhouse
capability: eventhouse/eventhouse/update
method: PATCH
path: /v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 282 — Items_UpdateEventhouse

## Commonly confused with

### Fabric 278 — Items_ListEventhouses

This operation changes an existing eventhouse's display name or description; it does not read or enumerate eventhouses in a workspace.

Choose Fabric 278 when: the goal is to see the eventhouses that already exist in a workspace, not to modify any.
Choose this operation when: an existing eventhouse's display name or description needs to change.

### Fabric 279 — Items_CreateEventhouse

This operation modifies an eventhouse that already exists; it never creates a new item.

Choose Fabric 279 when: no eventhouse with the intended identity exists yet, and a new one needs to be provisioned.
Choose this operation when: an existing eventhouse's display name or description needs to change.

### Fabric 280 — Items_DeleteEventhouse

This operation changes the eventhouse's name or description while the item continues to exist; it never removes the item.

Choose Fabric 280 when: a specific eventhouse, already identified by ID, needs to be permanently or soft removed.
Choose this operation when: an existing eventhouse's display name or description needs to change, and the item itself should remain.

### Fabric 281 — Items_GetEventhouse

This operation writes new values for display name or description; it does not merely read the eventhouse's current properties.

Choose Fabric 281 when: the current properties of an eventhouse need to be read, not changed.
Choose this operation when: an existing eventhouse's display name or description needs to change.

### Fabric 283 — Items_GetEventhouseDefinition

This operation changes item-level metadata (display name, description); it does not retrieve the eventhouse's full definition payload.

Choose Fabric 283 when: the complete definition payload (its parts and content) of one specific eventhouse is needed.
Choose this operation when: only the eventhouse's display name or description needs to change.

### Fabric 284 — Items_UpdateEventhouseDefinition

This operation changes item-level metadata (display name, description); it does not override the eventhouse's full definition payload.

Choose Fabric 284 when: an existing eventhouse's definition needs to be sent, for example with a `.platform` file. It changes no database.
Choose this operation when: only the eventhouse's display name or description needs to change, not its underlying definition.
