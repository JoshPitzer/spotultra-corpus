---
plane: Fabric
spotultra_id: "216"
operation_id: Items_DeleteDataflow
capability: dataflows/dataflows/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 216 — Items_DeleteDataflow

## Commonly confused with

### PowerBI 149 — Dataflows_GetDataflows

This returns a metadata list covering every dataflow in a Power BI workspace, rather than deleting one.

Choose PowerBI 149 when: the goal is to see which dataflows exist in a Power BI workspace.
Choose this operation when: a specific Dataflow item in a Fabric workspace needs to be removed.

### PowerBI 151 — Dataflows_DeleteDataflow

This is the same semantic operation — deleting a dataflow — issued on the Power BI plane against `api.powerbi.com` instead, addressed by `groupId` and `dataflowId` rather than `workspaceId` and `dataflowId`, and it always performs the Power BI deletion behavior rather than offering a `hardDelete` choice between soft and permanent deletion.

Choose PowerBI 151 when: the target is a dataflow reached through the Power BI dataflow group/workspace API surface.
Choose this operation when: the target is a Dataflow item in a Fabric workspace, including control over hard versus soft deletion.

### PowerBI 152 — Dataflows_GetDataflow

This exports the definition of one specific dataflow as a JSON file on the Power BI plane, leaving it untouched, rather than deleting it.

Choose PowerBI 152 when: a Power BI dataflow's definition needs to be retrieved, not removed.
Choose this operation when: a Fabric Dataflow item needs to be deleted.

### PowerBI 153 — Dataflows_UpdateDataflow

This changes the properties of an existing dataflow on the Power BI plane while leaving it in place, rather than deleting it.

Choose PowerBI 153 when: a Power BI dataflow's properties need to change but it should continue to exist.
Choose this operation when: the Fabric Dataflow item should no longer exist at all.

### Fabric 214 — Items_ListDataflows

This returns the list of existing Dataflow items in a workspace, rather than deleting one.

Choose Fabric 214 when: the goal is to see which Dataflow items exist in a workspace.
Choose this operation when: a specific, already-identified Dataflow item needs to be removed.

### Fabric 215 — Items_CreateDataflow

This provisions a brand-new Dataflow item in a workspace, the opposite effect of removing one.

Choose Fabric 215 when: a new Dataflow item needs to be created.
Choose this operation when: an existing Dataflow item needs to be removed.

### Fabric 217 — Items_GetDataflow

This returns the properties of one specific Dataflow item, leaving it untouched, rather than removing it.

Choose Fabric 217 when: a Dataflow item's properties need to be read.
Choose this operation when: the Dataflow item needs to be deleted.

### Fabric 218 — Items_UpdateDataflow

This changes the display name or description of one specific Dataflow item while leaving it in place, rather than removing it.

Choose Fabric 218 when: a Dataflow item's properties need to change but the item should continue to exist.
Choose this operation when: the Dataflow item should no longer exist at all.
