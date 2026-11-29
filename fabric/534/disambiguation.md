---
plane: Fabric
spotultra_id: "534"
operation_id: Items_ListOperationsAgents
capability: agents/operations-agent/list
method: GET
path: /v1/workspaces/{workspaceId}/operationsAgents
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 534 — Items_ListOperationsAgents

## Commonly confused with

### Fabric 535 — Items_CreateOperationsAgent

This sibling creates a brand-new OperationsAgent item in a workspace; it is a write operation with its own request body (display name, description, folder), not a read of what already exists.

Choose Fabric 535 when: you need to bring a new operations agent into existence in a workspace.
Choose this operation when: you want to see the operations agents that already exist in a workspace.

### Fabric 536 — Items_DeleteOperationsAgent

This sibling permanently removes one specific, already-known OperationsAgent item from a workspace; it is a write operation that changes tenant state and requires the item's ID up front.

Choose Fabric 536 when: you want to remove a specific operations agent you've already identified.
Choose this operation when: you first need to discover which operations agents exist, or find an item's ID, before acting on any of them.

### Fabric 537 — Items_GetOperationsAgent

This sibling retrieves the full properties of one specific, already-known OperationsAgent item by its ID; it returns a single item's detail rather than a collection.

Choose Fabric 537 when: you already know an operations agent's ID and want that one item's properties.
Choose this operation when: you don't yet know which operations agents exist or what their IDs are, and need the workspace's full listing first.

### Fabric 538 — Items_UpdateOperationsAgent

This sibling changes the properties (such as display name or description) of one specific, already-known OperationsAgent item; it is a write operation, not a read.

Choose Fabric 538 when: you need to modify a specific operations agent's properties.
Choose this operation when: you're finding out what operations agents exist and what their current properties are, not changing anything.

### Fabric 539 — Items_GetOperationsAgentDefinition

This sibling returns the internal public definition (configuration content) of one specific, already-known OperationsAgent item, not the lightweight item metadata a listing provides.

Choose Fabric 539 when: you already know which operations agent you want and need its underlying definition content.
Choose this operation when: you want the inventory of operations agents in a workspace with their metadata, not the definition content of one already-identified item.

### Fabric 540 — Items_UpdateOperationsAgentDefinition

This sibling overwrites the internal definition (configuration content) of one specific, already-known OperationsAgent item; it is a write operation targeted at a single item's definition, not a workspace-wide read.

Choose Fabric 540 when: you need to replace a specific operations agent's underlying definition.
Choose this operation when: you're identifying which operations agents exist in a workspace, not changing any agent's definition.
