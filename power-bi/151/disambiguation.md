---
plane: PowerBI
spotultra_id: "151"
operation_id: Dataflows_DeleteDataflow
capability: dataflows/dataflows/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 151 — Dataflows_DeleteDataflow

## Commonly confused with

### PowerBI 149 — Dataflows_GetDataflows

This returns the list of all dataflows in a workspace, identified only by `groupId`, rather than deleting anything.

Choose PowerBI 149 when: the goal is to see which dataflows exist in a workspace.
Choose this operation when: a specific, already-identified dataflow needs to be permanently removed.

### PowerBI 152 — Dataflows_GetDataflow

This exports the definition of one specific dataflow as a JSON file, leaving the dataflow untouched, rather than removing it.

Choose PowerBI 152 when: a dataflow's definition needs to be retrieved, not removed.
Choose this operation when: the dataflow itself needs to be deleted from storage.

### PowerBI 153 — Dataflows_UpdateDataflow

This changes the name, description, or settings of one specific dataflow while leaving it in place, rather than removing it.

Choose PowerBI 153 when: a dataflow's properties need to change but the dataflow should continue to exist.
Choose this operation when: the dataflow should no longer exist at all.

### Fabric 214 — Items_ListDataflows

This returns the list of Dataflow items in a Fabric workspace, rather than deleting one.

Choose Fabric 214 when: the goal is to see which Dataflow items exist in a Fabric workspace.
Choose this operation when: a specific Power BI dataflow needs to be permanently removed.

### Fabric 215 — Items_CreateDataflow

This provisions a brand-new Dataflow item in a Fabric workspace, the opposite effect of removing one.

Choose Fabric 215 when: a new Dataflow item needs to be created.
Choose this operation when: an existing Power BI dataflow needs to be removed.

### Fabric 216 — Items_DeleteDataflow

This is the same semantic operation — deleting a dataflow — issued on the Fabric plane against `api.fabric.microsoft.com` instead, addressed by `workspaceId` and `dataflowId` rather than `groupId` and `dataflowId`, and it additionally supports an optional `hardDelete` flag for permanent removal versus soft deletion.

Choose Fabric 216 when: the target is a Dataflow item in a Fabric workspace, including control over hard versus soft deletion.
Choose this operation when: the target is a dataflow reached through the Power BI dataflow group/workspace API surface.

### Fabric 217 — Items_GetDataflow

This returns the properties of one specific Dataflow item in a Fabric workspace, leaving it untouched, rather than removing it.

Choose Fabric 217 when: a Fabric Dataflow item's properties need to be read.
Choose this operation when: the Power BI dataflow needs to be deleted.

### Fabric 218 — Items_UpdateDataflow

This changes the display name or description of one specific Dataflow item in a Fabric workspace while leaving it in place, rather than removing it.

Choose Fabric 218 when: a Fabric Dataflow item's properties need to change but the item should continue to exist.
Choose this operation when: the Power BI dataflow should no longer exist at all.
