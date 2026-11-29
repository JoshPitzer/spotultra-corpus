---
plane: Fabric
spotultra_id: "215"
operation_id: Items_CreateDataflow
capability: dataflows/dataflows/create
method: POST
path: /v1/workspaces/{workspaceId}/dataflows
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 215 — Items_CreateDataflow

## Commonly confused with

### PowerBI 149 — Dataflows_GetDataflows

This returns a metadata list covering every dataflow in a Power BI workspace, rather than creating a new one.

Choose PowerBI 149 when: the goal is to see which dataflows exist in a Power BI workspace.
Choose this operation when: a new Dataflow item needs to be provisioned in a Fabric workspace.

### PowerBI 151 — Dataflows_DeleteDataflow

This permanently removes one specific dataflow on the Power BI plane, the opposite effect of creating one.

Choose PowerBI 151 when: an existing Power BI dataflow needs to be removed.
Choose this operation when: a new Dataflow item needs to be created.

### PowerBI 152 — Dataflows_GetDataflow

This exports the definition of one specific existing dataflow on the Power BI plane, rather than creating a new one.

Choose PowerBI 152 when: an existing Power BI dataflow's definition needs to be retrieved.
Choose this operation when: a new Dataflow item needs to be created, optionally with its own definition.

### PowerBI 153 — Dataflows_UpdateDataflow

This changes the properties of an existing dataflow on the Power BI plane, rather than creating a new one.

Choose PowerBI 153 when: an existing Power BI dataflow's properties need to change.
Choose this operation when: a Dataflow item does not yet exist and needs to be created.

### Fabric 214 — Items_ListDataflows

This returns the list of existing Dataflow items in a workspace, rather than creating a new one.

Choose Fabric 214 when: the goal is to see which Dataflow items already exist in a workspace.
Choose this operation when: a new Dataflow item needs to be added to the workspace.

### Fabric 216 — Items_DeleteDataflow

This permanently or soft-deletes one specific existing Dataflow item, the opposite effect of creating one.

Choose Fabric 216 when: an existing Dataflow item needs to be removed.
Choose this operation when: a new Dataflow item needs to be created.

### Fabric 217 — Items_GetDataflow

This returns the properties of one specific existing Dataflow item, rather than creating a new one.

Choose Fabric 217 when: an existing Dataflow item's properties need to be read.
Choose this operation when: a Dataflow item does not yet exist and needs to be created.

### Fabric 218 — Items_UpdateDataflow

This changes the display name or description of an existing Dataflow item, rather than creating a new one.

Choose Fabric 218 when: an existing Dataflow item's properties need to change.
Choose this operation when: a Dataflow item does not yet exist and needs to be created.
