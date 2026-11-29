---
plane: Fabric
spotultra_id: "217"
operation_id: Items_GetDataflow
capability: dataflows/dataflows/get
method: GET
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 217 — Items_GetDataflow

## Commonly confused with

### PowerBI 149 — Dataflows_GetDataflows

This returns a metadata list covering every dataflow in a Power BI workspace, rather than the properties of one specific item.

Choose PowerBI 149 when: the goal is to see which dataflows exist in a Power BI workspace.
Choose this operation when: the ID of one specific Dataflow item is already known and its properties are needed.

### PowerBI 151 — Dataflows_DeleteDataflow

This permanently removes one specific dataflow on the Power BI plane, rather than reading its properties.

Choose PowerBI 151 when: a Power BI dataflow needs to be deleted.
Choose this operation when: a Fabric Dataflow item's properties need to be read, not removed.

### PowerBI 152 — Dataflows_GetDataflow

This is the same semantic operation — retrieving a single dataflow — issued on the Power BI plane against `api.powerbi.com` instead, addressed by `groupId` and `dataflowId` rather than `workspaceId` and `dataflowId`, and it returns an exported JSON definition file rather than structured item properties.

Choose PowerBI 152 when: the caller needs the exported JSON definition file of a dataflow reached through the Power BI dataflow group/workspace API surface.
Choose this operation when: the caller needs structured Fabric item properties (`displayName`, `description`, `type`, `sensitivityLabel`, and so on) for a Dataflow item.

### PowerBI 153 — Dataflows_UpdateDataflow

This changes the properties of an existing dataflow on the Power BI plane, rather than reading them.

Choose PowerBI 153 when: a Power BI dataflow's properties need to change.
Choose this operation when: no changes are being made — only a Fabric Dataflow item's current properties are being read.

### Fabric 214 — Items_ListDataflows

This returns a metadata list covering every Dataflow item in a workspace, rather than the properties of one specific item.

Choose Fabric 214 when: the full set of Dataflow items in a workspace needs to be seen.
Choose this operation when: the ID of one specific Dataflow item is already known and its properties are needed.

### Fabric 215 — Items_CreateDataflow

This provisions a brand-new Dataflow item, rather than reading an existing one's properties.

Choose Fabric 215 when: a new Dataflow item needs to be created.
Choose this operation when: an existing Dataflow item's properties need to be read.

### Fabric 216 — Items_DeleteDataflow

This permanently or soft-deletes one specific Dataflow item, rather than reading its properties.

Choose Fabric 216 when: a specific Dataflow item needs to be removed.
Choose this operation when: the goal is to read a Dataflow item's properties, not remove it.

### Fabric 218 — Items_UpdateDataflow

This changes the display name or description of one specific Dataflow item, rather than reading its current properties.

Choose Fabric 218 when: a Dataflow item's display name or description needs to be changed.
Choose this operation when: no changes are being made — only the current properties are being read.
