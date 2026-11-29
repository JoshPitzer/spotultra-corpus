---
plane: Fabric
spotultra_id: "535"
operation_id: Items_CreateOperationsAgent
capability: agents/operations-agent/create
method: POST
path: /v1/workspaces/{workspaceId}/operationsAgents
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 535 — Items_CreateOperationsAgent

## Commonly confused with

### Fabric 534 — Items_ListOperationsAgents

This sibling retrieves the existing OperationsAgent items already present in a workspace rather than creating a new one.

Choose Fabric 534 when: you want to see which OperationsAgent items already exist in a workspace.
Choose this operation when: you want to bring a new OperationsAgent item into existence in a workspace.

### Fabric 536 — Items_DeleteOperationsAgent

This sibling permanently removes an existing OperationsAgent item from a workspace rather than adding one.

Choose Fabric 536 when: you want to remove an OperationsAgent item that already exists and is no longer needed.
Choose this operation when: you want to add a brand-new OperationsAgent item to a workspace.

### Fabric 537 — Items_GetOperationsAgent

This sibling reads the metadata of one already-existing OperationsAgent item, identified by its item ID, rather than creating a new item.

Choose Fabric 537 when: you already have an OperationsAgent and want to check its current details, such as its display name, folder, or state.
Choose this operation when: the OperationsAgent doesn't exist yet and needs to be created.

### Fabric 538 — Items_UpdateOperationsAgent

This sibling changes the metadata (such as display name or description) of an OperationsAgent item that already exists, rather than bringing a new item into being.

Choose Fabric 538 when: you need to rename or otherwise edit the metadata of an OperationsAgent that already exists.
Choose this operation when: no OperationsAgent exists yet for the scenario and one needs to be created first.

### Fabric 539 — Items_GetOperationsAgentDefinition

This sibling retrieves the definition payload (instructions, data sources, actions, message destination, run state) of an OperationsAgent that already exists, rather than creating the item or its definition.

Choose Fabric 539 when: you want to inspect the configuration of an OperationsAgent that has already been created.
Choose this operation when: the OperationsAgent doesn't exist yet, whether or not you plan to supply a definition at creation time.

### Fabric 540 — Items_UpdateOperationsAgentDefinition

This sibling replaces the definition payload of an already-existing OperationsAgent — its instructions, data sources, actions, message destination, or run state — rather than creating the item.

Choose Fabric 540 when: an OperationsAgent already exists and its configuration (instructions, data sources, actions, or whether it should run) needs to change.
Choose this operation when: the OperationsAgent itself doesn't exist yet; you can also supply an initial definition as part of creation.
