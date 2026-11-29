---
plane: Fabric
spotultra_id: "187"
operation_id: Items_UpdateDataAgent
capability: agents/data-agent/update
method: PATCH
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 187 — Items_UpdateDataAgent

## Commonly confused with

### Fabric 183 — Items_ListDataAgents

This sibling reads a page of DataAgents across a workspace; it changes nothing.

Choose Fabric 183 when: you need to find which DataAgent to change.
Choose this operation when: you already know which DataAgent to change and want to apply the change.

### Fabric 184 — Items_CreateDataAgent

This sibling brings a new DataAgent into existence; it does not modify one that already exists.

Choose Fabric 184 when: the DataAgent doesn't exist yet.
Choose this operation when: the DataAgent already exists and needs a different name or description.

### Fabric 185 — Items_DeleteDataAgent

This sibling removes the DataAgent entirely; it does not change its properties while keeping it.

Choose Fabric 185 when: you want the DataAgent gone, not renamed or re-described.
Choose this operation when: you want the DataAgent to keep existing, just with different display name or description.

### Fabric 186 — Items_GetDataAgent

This sibling only reads the DataAgent's current properties; it makes no changes.

Choose Fabric 186 when: you only want to view the current display name or description.
Choose this operation when: you want to change the display name or description.

### Fabric 188 — Items_GetDataAgentDefinition

This sibling retrieves the DataAgent's underlying configuration content, not its item-level display name or description.

Choose Fabric 188 when: you need to read the DataAgent's configuration content.
Choose this operation when: you want to change the DataAgent's display name or description, not its configuration.

### Fabric 189 — Items_UpdateDataAgentDefinition

This sibling overwrites the DataAgent's configuration content (its public definition); it does not change display name or description.

Choose Fabric 189 when: you want to replace what the DataAgent is configured to do.
Choose this operation when: you want to change the DataAgent's display name or description, leaving its configuration untouched.
