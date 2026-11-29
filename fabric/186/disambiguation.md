---
plane: Fabric
spotultra_id: "186"
operation_id: Items_GetDataAgent
capability: agents/data-agent/get
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 186 — Items_GetDataAgent

## Commonly confused with

### Fabric 183 — Items_ListDataAgents

This sibling returns a page of many DataAgents across a workspace, not the full detail of one already-known item.

Choose Fabric 183 when: you don't yet know which specific DataAgent you need, or you want the whole set.
Choose this operation when: you already have one DataAgent's ID and want its details.

### Fabric 184 — Items_CreateDataAgent

This sibling brings a new DataAgent into existence; it returns nothing about an item that already exists.

Choose Fabric 184 when: the DataAgent you need doesn't exist yet.
Choose this operation when: the DataAgent already exists and you want to read its properties.

### Fabric 185 — Items_DeleteDataAgent

This sibling removes a DataAgent; it returns no property detail.

Choose Fabric 185 when: you want the DataAgent removed.
Choose this operation when: you want to inspect the DataAgent's properties, not remove it.

### Fabric 187 — Items_UpdateDataAgent

This sibling changes a DataAgent's display name or description; it is a write, not a read.

Choose Fabric 187 when: you want to change the DataAgent's display name or description.
Choose this operation when: you only want to view the DataAgent's current properties, unchanged.

### Fabric 188 — Items_GetDataAgentDefinition

This sibling retrieves the DataAgent's underlying configuration content (its public definition parts), not its item-level properties like display name and description.

Choose Fabric 188 when: you need the DataAgent's configuration content itself.
Choose this operation when: you need the DataAgent's item-level properties — name, description, folder, sensitivity label — not its internal configuration.

### Fabric 189 — Items_UpdateDataAgentDefinition

This sibling overwrites the DataAgent's configuration content; it is a write and returns no property detail.

Choose Fabric 189 when: you want to replace the DataAgent's configuration.
Choose this operation when: you only want to read the DataAgent's current item-level properties.
