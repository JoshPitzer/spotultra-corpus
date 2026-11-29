---
plane: Fabric
spotultra_id: "536"
operation_id: Items_DeleteOperationsAgent
capability: agents/operations-agent/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 536 — Items_DeleteOperationsAgent

## Commonly confused with

### Fabric 534 — Items_ListOperationsAgents

This sibling returns the collection of OperationsAgent items that already exist in a workspace; it is a read operation that requires no specific item ID, only a workspace ID.

Choose Fabric 534 when: you don't yet know which operations agents exist in a workspace, or need to find an item's ID before acting on it.
Choose this operation when: you already know which specific operations agent to remove and want it deleted.

### Fabric 535 — Items_CreateOperationsAgent

This sibling brings a brand-new OperationsAgent item into existence in a workspace; it is a write operation that adds an item rather than removing one.

Choose Fabric 535 when: you need to bring a new operations agent into existence in a workspace.
Choose this operation when: you want an existing operations agent removed from the workspace.

### Fabric 537 — Items_GetOperationsAgent

This sibling retrieves the current properties of one specific, already-known OperationsAgent item; it is a read operation that leaves the item unchanged.

Choose Fabric 537 when: you want to see or confirm a specific operations agent's current properties without altering it.
Choose this operation when: you want that item removed from the workspace, not just inspected.

### Fabric 538 — Items_UpdateOperationsAgent

This sibling changes the properties (such as display name or description) of one specific, already-known OperationsAgent item while the item itself continues to exist.

Choose Fabric 538 when: you want to modify a specific operations agent's properties but keep the item in place.
Choose this operation when: you want the item itself removed, not modified.

### Fabric 539 — Items_GetOperationsAgentDefinition

This sibling retrieves the internal public definition (configuration content) of one specific, already-known OperationsAgent item; it is a read operation that leaves the item unchanged.

Choose Fabric 539 when: you want to inspect a specific operations agent's underlying definition content.
Choose this operation when: you want the item removed from the workspace entirely, not just its definition read.

### Fabric 540 — Items_UpdateOperationsAgentDefinition

This sibling overwrites the internal definition (configuration content) of one specific, already-known OperationsAgent item while the item itself continues to exist.

Choose Fabric 540 when: you want to replace a specific operations agent's underlying definition but keep the item itself.
Choose this operation when: you want the item itself removed, not reconfigured.
