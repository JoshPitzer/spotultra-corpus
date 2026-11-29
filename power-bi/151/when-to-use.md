---
plane: PowerBI
spotultra_id: "151"
operation_id: Dataflows_DeleteDataflow
capability: dataflows/dataflows/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 151 — Dataflows_DeleteDataflow

## Use this when

- You want to permanently remove a dataflow you no longer need from a Power BI workspace.
- You're cleaning up test or duplicate dataflows in a workspace.
- You need to remove a dataflow's definition file and model along with the dataflow itself.
- You're decommissioning a data prep process and want its dataflow gone from storage entirely.
- You already know exactly which dataflow, in which workspace, needs to be deleted.
