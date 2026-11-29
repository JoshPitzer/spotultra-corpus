---
plane: Fabric
spotultra_id: "214"
operation_id: Items_ListDataflows
capability: dataflows/dataflows/list
method: GET
path: /v1/workspaces/{workspaceId}/dataflows
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 214 — Items_ListDataflows

## Commonly confused with

### PowerBI 149 — Dataflows_GetDataflows

This is the same semantic operation — listing dataflows — issued on the Power BI plane against `api.powerbi.com` instead, addressed by `groupId` rather than `workspaceId`, without folder scoping, recursion, or pagination parameters.

Choose PowerBI 149 when: the caller is working against the Power BI dataflow group/workspace API surface.
Choose this operation when: the caller is working against the Fabric item model, including folder-scoped or recursive listing and pagination within a workspace.

### PowerBI 151 — Dataflows_DeleteDataflow

This permanently removes one specific dataflow by `groupId` and `dataflowId` on the Power BI plane, rather than listing dataflows.

Choose PowerBI 151 when: a specific Power BI dataflow needs to be deleted.
Choose this operation when: the goal is to see what Dataflow items exist in a Fabric workspace, not to remove one.

### PowerBI 152 — Dataflows_GetDataflow

This exports the definition of one specific dataflow as a JSON file on the Power BI plane, rather than listing dataflows.

Choose PowerBI 152 when: a specific Power BI dataflow's exported JSON definition is needed.
Choose this operation when: the full set of Dataflow items in a Fabric workspace needs to be seen.

### PowerBI 153 — Dataflows_UpdateDataflow

This changes the name, description, or settings of one specific dataflow on the Power BI plane, rather than listing dataflows.

Choose PowerBI 153 when: a specific Power BI dataflow's properties need to be changed.
Choose this operation when: no changes are being made — only the current set of Dataflow items in the workspace is being read.

### Fabric 215 — Items_CreateDataflow

This creates a brand-new Dataflow item in the workspace, rather than reading the existing list.

Choose Fabric 215 when: a new Dataflow item needs to be provisioned.
Choose this operation when: the goal is to read the existing Dataflow items in a workspace, not create one.

### Fabric 216 — Items_DeleteDataflow

This permanently or soft-deletes one specific Dataflow item by `workspaceId` and `dataflowId`, rather than listing dataflows.

Choose Fabric 216 when: a specific Dataflow item needs to be removed.
Choose this operation when: the goal is to see what Dataflow items exist in the workspace, not remove one.

### Fabric 217 — Items_GetDataflow

This returns the properties of one specific Dataflow item, rather than the full list.

Choose Fabric 217 when: the item ID of a specific dataflow is already known and its properties are needed.
Choose this operation when: the full set of Dataflow items in a workspace needs to be seen.

### Fabric 218 — Items_UpdateDataflow

This changes the display name or description of one specific Dataflow item, rather than reading the workspace's dataflow list.

Choose Fabric 218 when: a specific Dataflow item's properties need to be changed.
Choose this operation when: no changes are being made — only the current set of Dataflow items in the workspace is being read.
