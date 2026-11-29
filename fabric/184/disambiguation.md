---
plane: Fabric
spotultra_id: "184"
operation_id: Items_CreateDataAgent
capability: agents/data-agent/create
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 184 — Items_CreateDataAgent

## Commonly confused with

### Fabric 183 — Items_ListDataAgents

This sibling reads the set of DataAgents already in a workspace; it creates nothing.

Choose Fabric 183 when: you want to see what DataAgents already exist before deciding whether a new one is needed.
Choose this operation when: you've decided a new DataAgent should exist and want it created.

### Fabric 185 — Items_DeleteDataAgent

This sibling removes an existing DataAgent; it is the inverse of creation, not a way to make a new item.

Choose Fabric 185 when: you want an existing DataAgent gone.
Choose this operation when: you want a DataAgent to start existing.

### Fabric 186 — Items_GetDataAgent

This sibling reads the properties of one already-existing DataAgent; it never brings a new item into being.

Choose Fabric 186 when: you need details about a DataAgent that already exists.
Choose this operation when: the DataAgent you need doesn't exist yet.

### Fabric 187 — Items_UpdateDataAgent

This sibling changes the display name or description of an existing DataAgent; it does not create a new item.

Choose Fabric 187 when: you want to rename or re-describe a DataAgent that's already there.
Choose this operation when: no such DataAgent exists yet and one needs to be brought into existence.

### Fabric 188 — Items_GetDataAgentDefinition

This sibling retrieves the configuration content of an existing DataAgent; it presumes the item already exists.

Choose Fabric 188 when: you need to read the configuration of a DataAgent that's already been created.
Choose this operation when: you're creating the DataAgent for the first time, optionally supplying its initial configuration as part of that creation.

### Fabric 189 — Items_UpdateDataAgentDefinition

This sibling overwrites the configuration of an existing DataAgent; it operates on an item that must already exist.

Choose Fabric 189 when: you want to replace the configuration of a DataAgent that's already been created.
Choose this operation when: the DataAgent doesn't exist yet, whether or not you're supplying its definition up front.
