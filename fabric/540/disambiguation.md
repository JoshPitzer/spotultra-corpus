---
plane: Fabric
spotultra_id: "540"
operation_id: Items_UpdateOperationsAgentDefinition
capability: agents/operations-agent/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 540 — Items_UpdateOperationsAgentDefinition

## Commonly confused with

### Fabric 534 — Items_ListOperationsAgents

This sibling enumerates the OperationsAgent items that exist in a workspace, returning their basic properties (such as ID, display name, and description) rather than any single agent's internal configuration.

Choose Fabric 534 when: you need to find out which operations agents exist in a workspace, or look up an agent's ID or name before acting on it.
Choose this operation when: you already have a specific operations agent's ID and want to replace its stored definition (instructions, data sources, actions) with a new one.

### Fabric 535 — Items_CreateOperationsAgent

This sibling creates a brand-new OperationsAgent item in a workspace, optionally seeding it with an initial definition at creation time.

Choose Fabric 535 when: no operations agent exists yet for what you want to monitor, and you need to create the item itself.
Choose this operation when: the operations agent item already exists and you want to overwrite its existing definition with new content.

### Fabric 536 — Items_DeleteOperationsAgent

This sibling permanently removes an OperationsAgent item and its definition from the workspace.

Choose Fabric 536 when: you want the operations agent gone entirely, with nothing left to update.
Choose this operation when: you want the operations agent to keep existing but with different instructions, data sources, actions, or run state.

### Fabric 537 — Items_GetOperationsAgent

This sibling retrieves an OperationsAgent item's basic properties (ID, display name, description, workspace) without returning or changing its definition content.

Choose Fabric 537 when: you only need the agent's item-level metadata, such as its display name or description.
Choose this operation when: you want to change the agent's actual configuration content, not just read its metadata.

### Fabric 538 — Items_UpdateOperationsAgent

This sibling updates the OperationsAgent item's own metadata — its display name and/or description — and does not touch the agent's definition (instructions, data sources, actions, playbook, or run state).

Choose Fabric 538 when: you only want to rename the operations agent or change its description.
Choose this operation when: you want to change what the agent actually does — its instructions, data sources, actions, message destination, or whether it runs — by replacing its definition.

### Fabric 539 — Items_GetOperationsAgentDefinition

This sibling is the read counterpart: it retrieves the operations agent's current definition content without changing anything.

Choose Fabric 539 when: you want to inspect or export the agent's current instructions, data sources, actions, or run state, for example before editing them.
Choose this operation when: you have a new or modified definition ready and want to write it into the operations agent, replacing what is currently stored.
