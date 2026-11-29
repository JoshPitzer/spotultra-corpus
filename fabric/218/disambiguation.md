---
plane: Fabric
spotultra_id: "218"
operation_id: Items_UpdateDataflow
capability: dataflows/dataflows/update
method: PATCH
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 218 — Items_UpdateDataflow

## Commonly confused with

### PowerBI 149 — Dataflows_GetDataflows

This returns a metadata list covering every dataflow in a Power BI workspace, rather than changing a specific item's properties.

Choose PowerBI 149 when: the goal is to see which dataflows exist in a Power BI workspace.
Choose this operation when: a specific, already-identified Dataflow item's display name or description need to change.

### PowerBI 151 — Dataflows_DeleteDataflow

This permanently removes one specific dataflow on the Power BI plane, rather than changing its properties.

Choose PowerBI 151 when: a Power BI dataflow needs to be deleted entirely.
Choose this operation when: a Fabric Dataflow item should continue to exist but with a different display name or description.

### PowerBI 152 — Dataflows_GetDataflow

This exports the current definition of one specific dataflow as a JSON file on the Power BI plane, without changing anything, rather than updating properties.

Choose PowerBI 152 when: a Power BI dataflow's current definition needs to be read.
Choose this operation when: a Fabric Dataflow item's display name or description needs to be changed.

### PowerBI 153 — Dataflows_UpdateDataflow

This is the same semantic operation — updating a dataflow — issued on the Power BI plane against `api.powerbi.com` instead, addressed by `groupId` and `dataflowId` rather than `workspaceId` and `dataflowId`, and it accepts `name`, `description`, `allowNativeQueries`, and `computeEngineBehavior` in its request body rather than only `displayName` and `description`.

Choose PowerBI 153 when: the target is a dataflow reached through the Power BI dataflow group/workspace API surface, including changes to native-query and compute-engine settings.
Choose this operation when: the target is a Dataflow item reached through the Fabric item API, and only its display name or description needs to change.

### Fabric 214 — Items_ListDataflows

This returns a metadata list covering every Dataflow item in a workspace, rather than changing one item's properties.

Choose Fabric 214 when: the goal is to see which Dataflow items exist in a workspace.
Choose this operation when: a specific Dataflow item's display name or description need to change.

### Fabric 215 — Items_CreateDataflow

This provisions a brand-new Dataflow item in a workspace, rather than changing an existing one's properties.

Choose Fabric 215 when: a new Dataflow item needs to be created.
Choose this operation when: an existing Dataflow item's display name or description needs to change.

### Fabric 216 — Items_DeleteDataflow

This permanently or soft-deletes one specific Dataflow item, rather than changing its properties.

Choose Fabric 216 when: a specific Dataflow item needs to be removed.
Choose this operation when: the Dataflow item should continue to exist but with a different display name or description.

### Fabric 217 — Items_GetDataflow

This returns the properties of one specific Dataflow item without changing them, rather than updating it.

Choose Fabric 217 when: a Dataflow item's current properties need to be read.
Choose this operation when: a Dataflow item's display name or description needs to be changed.
