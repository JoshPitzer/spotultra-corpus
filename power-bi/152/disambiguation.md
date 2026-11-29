---
plane: PowerBI
spotultra_id: "152"
operation_id: Dataflows_GetDataflow
capability: dataflows/dataflows/get
method: GET
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 152 — Dataflows_GetDataflow

## Commonly confused with

### PowerBI 149 — Dataflows_GetDataflows

This returns a metadata list covering every dataflow in a workspace, identified only by `groupId`, rather than the exported definition of one dataflow.

Choose PowerBI 149 when: the goal is to see which dataflows exist in a workspace.
Choose this operation when: the ID of one specific dataflow is already known and its full definition file is needed.

### PowerBI 151 — Dataflows_DeleteDataflow

This permanently removes the named dataflow, rather than exporting its definition.

Choose PowerBI 151 when: a specific dataflow needs to be deleted.
Choose this operation when: a specific dataflow's definition needs to be read, not removed.

### PowerBI 153 — Dataflows_UpdateDataflow

This changes the name, description, or settings of one specific dataflow, rather than exporting its current definition.

Choose PowerBI 153 when: a specific dataflow's properties need to be changed.
Choose this operation when: no changes are being made — only the dataflow's current definition is being retrieved.

### Fabric 214 — Items_ListDataflows

This returns a metadata list covering every Dataflow item in a Fabric workspace, rather than the exported definition of one dataflow.

Choose Fabric 214 when: the goal is to see which Dataflow items exist in a Fabric workspace.
Choose this operation when: the ID of one specific Power BI dataflow is already known and its definition is needed.

### Fabric 215 — Items_CreateDataflow

This provisions a brand-new Dataflow item in a Fabric workspace, rather than exporting an existing dataflow's definition.

Choose Fabric 215 when: a new Dataflow item needs to be created.
Choose this operation when: an existing Power BI dataflow's definition needs to be retrieved.

### Fabric 216 — Items_DeleteDataflow

This permanently or soft-deletes one specific Dataflow item in a Fabric workspace, rather than exporting its definition.

Choose Fabric 216 when: a specific Fabric Dataflow item needs to be removed.
Choose this operation when: the goal is to retrieve a Power BI dataflow's definition, not remove it.

### Fabric 217 — Items_GetDataflow

This is the same semantic operation — retrieving a single dataflow — issued on the Fabric plane against `api.fabric.microsoft.com` instead, addressed by `workspaceId` and `dataflowId` rather than `groupId` and `dataflowId`, and it returns structured item properties (`displayName`, `description`, `type`, `sensitivityLabel`, and so on) rather than an exported JSON definition file.

Choose Fabric 217 when: the caller needs structured Fabric item properties for a Dataflow item rather than the exported definition file.
Choose this operation when: the caller needs the exported JSON definition file of a dataflow reached through the Power BI dataflow group/workspace API surface.

### Fabric 218 — Items_UpdateDataflow

This changes the display name or description of one specific Dataflow item in a Fabric workspace, rather than exporting a dataflow's current definition.

Choose Fabric 218 when: a Fabric Dataflow item's properties need to be changed.
Choose this operation when: no changes are being made — only a Power BI dataflow's current definition is being retrieved.
