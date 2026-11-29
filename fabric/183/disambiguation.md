---
plane: Fabric
spotultra_id: "183"
operation_id: Items_ListDataAgents
capability: agents/data-agent/list
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 183 — Items_ListDataAgents

## Commonly confused with

### Fabric 184 — Items_CreateDataAgent

This sibling creates a brand-new DataAgent item in a workspace; it does not read or enumerate existing ones.

Choose Fabric 184 when: you want a new DataAgent to exist in the workspace and none of the current ones will do.
Choose this operation when: you want to see the DataAgents that already exist, not add one.

### Fabric 185 — Items_DeleteDataAgent

This sibling permanently or soft-deletes one already-identified DataAgent; it does not produce an inventory.

Choose Fabric 185 when: you already know which DataAgent to remove and want it gone.
Choose this operation when: you're still figuring out which DataAgents exist, possibly to find the one to delete.

### Fabric 186 — Items_GetDataAgent

This sibling returns the properties of exactly one DataAgent, identified by its ID; it never returns a set of items.

Choose Fabric 186 when: you already have a specific DataAgent's ID and want its current details.
Choose this operation when: you don't yet know which DataAgent(s) you're looking for and need the full or filtered set.

### Fabric 187 — Items_UpdateDataAgent

This sibling changes the display name or description of one specific DataAgent; it performs no enumeration.

Choose Fabric 187 when: you know which DataAgent to rename or re-describe.
Choose this operation when: you need to see what's in the workspace before deciding what to change.

### Fabric 188 — Items_GetDataAgentDefinition

This sibling retrieves the full public definition (configuration parts) of one named DataAgent, not a workspace-wide list of items.

Choose Fabric 188 when: you need the underlying configuration content of a DataAgent you've already identified.
Choose this operation when: you only need the list of DataAgents and their summary properties, not the configuration content of any one of them.

### Fabric 189 — Items_UpdateDataAgentDefinition

This sibling overwrites the configuration content of one specific DataAgent; it is a targeted write, not a workspace listing.

Choose Fabric 189 when: you're replacing the definition of a DataAgent you've already identified.
Choose this operation when: you're still surveying which DataAgents exist rather than changing any of their content.
