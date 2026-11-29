---
plane: Fabric
spotultra_id: "185"
operation_id: Items_DeleteDataAgent
capability: agents/data-agent/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 185 — Items_DeleteDataAgent

## Commonly confused with

### Fabric 183 — Items_ListDataAgents

This sibling enumerates DataAgents across a workspace; it removes nothing.

Choose Fabric 183 when: you need to find or confirm which DataAgent to act on before removing anything.
Choose this operation when: you already know which DataAgent to remove.

### Fabric 184 — Items_CreateDataAgent

This sibling brings a new DataAgent into existence; it is the inverse of deletion.

Choose Fabric 184 when: you want a DataAgent to start existing.
Choose this operation when: you want an existing DataAgent to stop existing.

### Fabric 186 — Items_GetDataAgent

This sibling reads a DataAgent's properties without touching its existence.

Choose Fabric 186 when: you want to inspect a DataAgent's details, not remove it.
Choose this operation when: you've decided the DataAgent itself should be removed.

### Fabric 187 — Items_UpdateDataAgent

This sibling changes a DataAgent's display name or description while leaving the item in place.

Choose Fabric 187 when: you want the DataAgent to keep existing but with different properties.
Choose this operation when: you want the DataAgent gone entirely, not modified.

### Fabric 188 — Items_GetDataAgentDefinition

This sibling reads a DataAgent's configuration content; it does not remove the item.

Choose Fabric 188 when: you need to see or export a DataAgent's configuration.
Choose this operation when: you're removing the DataAgent, not reading it.

### Fabric 189 — Items_UpdateDataAgentDefinition

This sibling replaces a DataAgent's configuration content while the item itself continues to exist.

Choose Fabric 189 when: you want to change what the DataAgent is configured to do, but keep the item.
Choose this operation when: you want the DataAgent item itself removed from the workspace.
