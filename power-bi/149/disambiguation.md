---
plane: PowerBI
spotultra_id: "149"
operation_id: Dataflows_GetDataflows
capability: dataflows/dataflows/list
method: GET
path: /v1.0/myorg/groups/{groupId}/dataflows
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 149 — Dataflows_GetDataflows

## Commonly confused with

### PowerBI 151 — Dataflows_DeleteDataflow

This permanently removes one specific dataflow from Power BI data prep storage, identified by `groupId` and `dataflowId`, rather than returning a list of dataflows.

Choose PowerBI 151 when: a specific, already-identified dataflow needs to be deleted from a workspace.
Choose this operation when: the goal is to see what dataflows exist in a workspace, not to remove one.

### PowerBI 152 — Dataflows_GetDataflow

This exports the definition of one specific dataflow, identified by `groupId` and `dataflowId`, as a JSON file, rather than returning the metadata list for every dataflow in the workspace.

Choose PowerBI 152 when: the dataflow's ID is already known and its definition file is needed.
Choose this operation when: the dataflow's ID isn't known yet, or the full set of dataflows in the workspace needs to be seen.

### PowerBI 153 — Dataflows_UpdateDataflow

This changes the name, description, or settings of one specific dataflow, identified by `groupId` and `dataflowId`, rather than returning the workspace's dataflow list.

Choose PowerBI 153 when: a specific dataflow's properties or settings need to be changed.
Choose this operation when: no changes are being made — only the current set of dataflows in the workspace is being read.

### Fabric 214 — Items_ListDataflows

This is the same semantic operation — listing dataflows — issued on the Fabric plane against `api.fabric.microsoft.com` instead, addressed by `workspaceId` rather than `groupId`, and it supports Fabric-specific paging, folder scoping, and Microsoft Entra service principal/managed identity support beyond service principal profiles.

Choose Fabric 214 when: the caller is working against the Fabric item model, including folder-scoped or recursive listing within a workspace.
Choose this operation when: the caller is working against the Power BI dataflow group/workspace API surface.

### Fabric 215 — Items_CreateDataflow

This creates a brand-new Dataflow item in a Fabric workspace, rather than reading the existing list of Power BI dataflows.

Choose Fabric 215 when: a new Dataflow item needs to be provisioned in a Fabric workspace.
Choose this operation when: the goal is to read the existing dataflows in a Power BI workspace, not create one.

### Fabric 216 — Items_DeleteDataflow

This permanently or soft-deletes one specific Dataflow item in a Fabric workspace, identified by `workspaceId` and `dataflowId`, rather than listing dataflows.

Choose Fabric 216 when: a specific Fabric Dataflow item needs to be removed.
Choose this operation when: the goal is to see what dataflows exist in a Power BI workspace, not to remove one.

### Fabric 217 — Items_GetDataflow

This returns the properties of one specific Dataflow item in a Fabric workspace, identified by `workspaceId` and `dataflowId`, rather than the full list of dataflows.

Choose Fabric 217 when: the Fabric item ID of a specific dataflow is already known and its properties are needed.
Choose this operation when: the full set of Power BI dataflows in a workspace needs to be seen.

### Fabric 218 — Items_UpdateDataflow

This changes the display name or description of one specific Dataflow item in a Fabric workspace, rather than reading the workspace's dataflow list.

Choose Fabric 218 when: a specific Fabric Dataflow item's properties need to be changed.
Choose this operation when: no changes are being made — only the current set of dataflows in the workspace is being read.
