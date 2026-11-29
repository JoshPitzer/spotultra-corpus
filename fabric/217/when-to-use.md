---
plane: Fabric
spotultra_id: "217"
operation_id: Items_GetDataflow
capability: dataflows/dataflows/get
method: GET
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 217 — Items_GetDataflow

## Use this when

- You already know a Dataflow item's ID and want to see its current properties.
- You need to check which folder a specific dataflow is filed under.
- You want to confirm a dataflow's sensitivity label or applied tags.
- You need to check a specific dataflow's default identity before running downstream operations against it.
- You're verifying a dataflow's display name or description before referencing it elsewhere.
