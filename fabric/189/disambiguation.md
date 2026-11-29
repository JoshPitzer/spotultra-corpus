---
plane: Fabric
spotultra_id: "189"
operation_id: Items_UpdateDataAgentDefinition
capability: agents/data-agent/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 189 — Items_UpdateDataAgentDefinition

## Commonly confused with

### Fabric 183 — Items_ListDataAgents

This sibling enumerates DataAgents across a workspace with summary properties; it does not write configuration content.

Choose Fabric 183 when: you need to find which DataAgent you want to reconfigure.
Choose this operation when: you already know which DataAgent to reconfigure and have the new definition ready.

### Fabric 184 — Items_CreateDataAgent

This sibling brings a new DataAgent into existence, optionally with an initial definition; it does not modify an already-existing DataAgent's definition.

Choose Fabric 184 when: the DataAgent doesn't exist yet.
Choose this operation when: the DataAgent already exists and its configuration needs to be replaced.

### Fabric 185 — Items_DeleteDataAgent

This sibling removes the DataAgent entirely; it does not replace its configuration while keeping the item.

Choose Fabric 185 when: you want the DataAgent removed altogether.
Choose this operation when: you want the DataAgent to keep existing, with a new configuration.

### Fabric 186 — Items_GetDataAgent

This sibling reads item-level properties like display name and description; it neither reads nor writes configuration content.

Choose Fabric 186 when: you want the DataAgent's name or description, not its configuration.
Choose this operation when: you want to replace the DataAgent's configuration content.

### Fabric 187 — Items_UpdateDataAgent

This sibling changes the DataAgent's display name or description; it does not touch its configuration content.

Choose Fabric 187 when: you want to rename or re-describe the DataAgent.
Choose this operation when: you want to change what the DataAgent is configured to do, not its name or description.

### Fabric 188 — Items_GetDataAgentDefinition

This sibling reads the DataAgent's current configuration content; it is the read counterpart to this write.

Choose Fabric 188 when: you want to see the DataAgent's current configuration without changing it.
Choose this operation when: you want to replace the DataAgent's configuration with new content.
