---
plane: Fabric
spotultra_id: "537"
operation_id: Items_GetOperationsAgent
capability: agents/operations-agent/get
method: GET
path: /v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 537 — Items_GetOperationsAgent

## Commonly confused with

### Fabric 534 — Items_ListOperationsAgents

Returns every OperationsAgent in a workspace rather than one specific item identified by ID.

Choose Fabric 534 when: you don't yet know a specific OperationsAgent's ID and want to see all OperationsAgents present in a workspace.
Choose this operation when: you already know the specific OperationsAgent's ID and want just that one item's properties.

### Fabric 535 — Items_CreateOperationsAgent

Creates a brand-new OperationsAgent item in a workspace, changing tenant state, rather than reading an existing one.

Choose Fabric 535 when: no OperationsAgent exists yet for what you need and you want to create one.
Choose this operation when: the OperationsAgent already exists and you only want to read its current properties.

### Fabric 536 — Items_DeleteOperationsAgent

Permanently removes the specified OperationsAgent item, changing tenant state, rather than reading it.

Choose Fabric 536 when: you want to remove an OperationsAgent that is no longer needed.
Choose this operation when: you want to inspect the OperationsAgent's properties, not remove it.

### Fabric 538 — Items_UpdateOperationsAgent

Changes the OperationsAgent's properties (such as display name or description), changing tenant state, rather than only reading them.

Choose Fabric 538 when: you need to modify an OperationsAgent's display name, description, or other item properties.
Choose this operation when: you only want to view the OperationsAgent's current properties without changing anything.

### Fabric 539 — Items_GetOperationsAgentDefinition

Returns the OperationsAgent's underlying definition content (its configuration payload), not the item's top-level properties such as state, tags, or sensitivity label.

Choose Fabric 539 when: you need the OperationsAgent's definition/configuration content itself.
Choose this operation when: you need the item's properties — state, display name, description, tags, sensitivity label — not its definition content.

### Fabric 540 — Items_UpdateOperationsAgentDefinition

Overrides the OperationsAgent's definition content, changing tenant state, rather than reading item properties.

Choose Fabric 540 when: you need to replace or update an OperationsAgent's definition/configuration content.
Choose this operation when: you only want to read the OperationsAgent's current item properties, not change its definition.
