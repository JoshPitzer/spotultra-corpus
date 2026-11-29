---
plane: PowerBI
spotultra_id: "153"
operation_id: Dataflows_UpdateDataflow
capability: dataflows/dataflows/update
method: PATCH
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 153 — Dataflows_UpdateDataflow

## Commonly confused with

### PowerBI 149 — Dataflows_GetDataflows

This returns a metadata list covering every dataflow in a workspace, identified only by `groupId`, rather than changing a specific dataflow's settings.

Choose PowerBI 149 when: the goal is to see which dataflows exist in a workspace.
Choose this operation when: a specific, already-identified dataflow's name, description, or settings need to change.

### PowerBI 151 — Dataflows_DeleteDataflow

This permanently removes the named dataflow, rather than changing its properties.

Choose PowerBI 151 when: a specific dataflow needs to be deleted entirely.
Choose this operation when: the dataflow should continue to exist but with different properties or settings.

### PowerBI 152 — Dataflows_GetDataflow

This exports the current definition of one specific dataflow as a JSON file, without changing anything, rather than updating its properties.

Choose PowerBI 152 when: a dataflow's current definition needs to be read.
Choose this operation when: a specific dataflow's name, description, or settings need to be changed.

### Fabric 214 — Items_ListDataflows

This returns a metadata list covering every Dataflow item in a Fabric workspace, rather than changing a specific dataflow's properties.

Choose Fabric 214 when: the goal is to see which Dataflow items exist in a Fabric workspace.
Choose this operation when: a specific Power BI dataflow's properties need to be changed.

### Fabric 215 — Items_CreateDataflow

This provisions a brand-new Dataflow item in a Fabric workspace, rather than changing an existing dataflow's properties.

Choose Fabric 215 when: a new Dataflow item needs to be created.
Choose this operation when: an existing Power BI dataflow's properties need to be changed.

### Fabric 216 — Items_DeleteDataflow

This permanently or soft-deletes one specific Dataflow item in a Fabric workspace, rather than changing its properties.

Choose Fabric 216 when: a specific Fabric Dataflow item needs to be removed.
Choose this operation when: the Power BI dataflow should continue to exist but with different properties.

### Fabric 217 — Items_GetDataflow

This returns the properties of one specific Dataflow item in a Fabric workspace without changing them, rather than updating a dataflow.

Choose Fabric 217 when: a Fabric Dataflow item's current properties need to be read.
Choose this operation when: a Power BI dataflow's name, description, or settings need to be changed.

### Fabric 218 — Items_UpdateDataflow

This is the same semantic operation — updating a dataflow — issued on the Fabric plane against `api.fabric.microsoft.com` instead, addressed by `workspaceId` and `dataflowId` rather than `groupId` and `dataflowId`, and it accepts only `displayName` and `description` in its request body rather than also accepting `allowNativeQueries` and `computeEngineBehavior`.

Choose Fabric 218 when: the target is a Dataflow item reached through the Fabric item API, and only its display name or description needs to change.
Choose this operation when: the target is a dataflow reached through the Power BI dataflow group/workspace API surface, including changes to native-query and compute-engine settings.
