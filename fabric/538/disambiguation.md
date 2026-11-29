---
plane: Fabric
spotultra_id: "538"
operation_id: Items_UpdateOperationsAgent
capability: agents/operations-agent/update
method: PATCH
path: /v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 538 — Items_UpdateOperationsAgent

## Commonly confused with

### Fabric 534 — Items_ListOperationsAgents

This sibling returns the collection of OperationsAgent items in a workspace; it is a read operation that discovers what exists, not one that changes any item.

Choose Fabric 534 when: you don't yet know which operations agents exist or what their IDs are, and need the workspace's full listing first.
Choose this operation when: you already know which operations agent you want and need to change its display name or description.

### Fabric 535 — Items_CreateOperationsAgent

This sibling brings a brand-new OperationsAgent item into existence in a workspace; it is a write operation with its own creation request body, not a change to an item that already exists.

Choose Fabric 535 when: you need to bring a new operations agent into existence in a workspace.
Choose this operation when: you're modifying the display name or description of an operations agent that already exists.

### Fabric 536 — Items_DeleteOperationsAgent

This sibling permanently removes one specific, already-known OperationsAgent item from a workspace; it is a write operation that ends the item's existence rather than modifying its properties.

Choose Fabric 536 when: you want to remove a specific operations agent you've already identified.
Choose this operation when: you want to keep the operations agent but change its display name or description.

### Fabric 537 — Items_GetOperationsAgent

This sibling retrieves the current properties of one specific, already-known OperationsAgent item; it is a read operation that changes nothing.

Choose Fabric 537 when: you already know an operations agent's ID and just want to see its current properties.
Choose this operation when: you already know an operations agent's ID and want to change its display name or description.

### Fabric 539 — Items_GetOperationsAgentDefinition

This sibling returns the internal public definition (configuration content) of one specific, already-known OperationsAgent item; it is a read of definition content, not item metadata, and changes nothing.

Choose Fabric 539 when: you already know which operations agent you want and need to see its underlying definition content.
Choose this operation when: you want to change a specific operations agent's display name or description, not read or replace its definition content.

### Fabric 540 — Items_UpdateOperationsAgentDefinition

This sibling overwrites the internal definition (configuration content) of one specific, already-known OperationsAgent item; it is a write operation targeted at the agent's definition, not its display name or description.

Choose Fabric 540 when: you need to replace a specific operations agent's underlying definition content.
Choose this operation when: you need to change a specific operations agent's display name or description, not its underlying definition.
