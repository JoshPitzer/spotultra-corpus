---
plane: Fabric
spotultra_id: "539"
operation_id: Items_GetOperationsAgentDefinition
capability: agents/operations-agent/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 539 — Items_GetOperationsAgentDefinition

## Commonly confused with

### Fabric 534 — Items_ListOperationsAgents

This sibling returns the list of OperationsAgent items in a workspace — names and display properties for every OperationsAgent present, not the internal configuration content of any one of them.

Choose Fabric 534 when: you need to see which OperationsAgents exist in a workspace, or find one's ID before working with it further.
Choose this operation when: you already know which OperationsAgent you want and need its actual definition content, not just its listing.

### Fabric 535 — Items_CreateOperationsAgent

This sibling creates a brand-new OperationsAgent item in a workspace, optionally supplying an initial definition; it changes tenant state by adding an item.

Choose Fabric 535 when: you're setting up a new OperationsAgent that doesn't exist yet.
Choose this operation when: the OperationsAgent already exists and you want to read its current definition, not create a new one.

### Fabric 536 — Items_DeleteOperationsAgent

This sibling permanently removes an existing OperationsAgent item from a workspace; it changes tenant state by deleting an item.

Choose Fabric 536 when: you want an OperationsAgent removed from the workspace entirely.
Choose this operation when: you want to keep the OperationsAgent and just read its definition content.

### Fabric 537 — Items_GetOperationsAgent

This sibling returns the OperationsAgent's own item properties (such as its name, description, and workspace placement) — not its internal configuration definition.

Choose Fabric 537 when: you want the display properties of a single OperationsAgent, like its name or description.
Choose this operation when: you want the underlying definition content that drives the OperationsAgent's behavior, not just its display properties.

### Fabric 538 — Items_UpdateOperationsAgent

This sibling changes the OperationsAgent's item properties (such as its name or description); it changes tenant state.

Choose Fabric 538 when: you want to rename or otherwise edit an OperationsAgent's properties.
Choose this operation when: you only want to read the existing definition content, not change any property.

### Fabric 540 — Items_UpdateOperationsAgentDefinition

This sibling overrides the OperationsAgent's definition content with new content supplied by the caller; it changes tenant state.

Choose Fabric 540 when: you want to replace an OperationsAgent's definition with new content.
Choose this operation when: you want to read the current definition content without changing it.
