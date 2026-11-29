---
plane: Fabric
spotultra_id: "188"
operation_id: Items_GetDataAgentDefinition
capability: agents/data-agent/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 188 — Items_GetDataAgentDefinition

## Commonly confused with

### Fabric 183 — Items_ListDataAgents

This sibling enumerates DataAgent items across a workspace with summary properties only; it never returns a DataAgent's configuration content.

Choose Fabric 183 when: you need to find which DataAgents exist in a workspace.
Choose this operation when: you already know which DataAgent you need and want its configuration content.

### Fabric 184 — Items_CreateDataAgent

This sibling creates a new DataAgent, optionally supplying an initial definition; it does not retrieve an existing one's definition.

Choose Fabric 184 when: the DataAgent doesn't exist yet and you're creating it, possibly with a starting definition.
Choose this operation when: the DataAgent already exists and you want to read its current configuration.

### Fabric 185 — Items_DeleteDataAgent

This sibling removes the DataAgent entirely; it returns no configuration content.

Choose Fabric 185 when: you want the DataAgent gone.
Choose this operation when: you want to read the DataAgent's configuration, not remove it.

### Fabric 186 — Items_GetDataAgent

This sibling returns item-level properties — display name, description, folder, sensitivity label — not the DataAgent's internal configuration content.

Choose Fabric 186 when: you need the DataAgent's name, description, or other item-level metadata.
Choose this operation when: you need the DataAgent's underlying configuration (its data source setup, example queries, and related definition parts), not just its item-level metadata.

### Fabric 187 — Items_UpdateDataAgent

This sibling changes the DataAgent's display name or description; it neither reads nor writes the DataAgent's configuration content.

Choose Fabric 187 when: you want to change the DataAgent's display name or description.
Choose this operation when: you want to read the DataAgent's configuration content, unchanged.

### Fabric 189 — Items_UpdateDataAgentDefinition

This sibling overwrites the DataAgent's configuration content; it is the write counterpart to this read.

Choose Fabric 189 when: you want to replace the DataAgent's configuration with new content.
Choose this operation when: you want to read the DataAgent's current configuration without changing it.
