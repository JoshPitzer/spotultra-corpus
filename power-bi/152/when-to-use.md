---
plane: PowerBI
spotultra_id: "152"
operation_id: Dataflows_GetDataflow
capability: dataflows/dataflows/get
method: GET
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 152 — Dataflows_GetDataflow

## Use this when

- You need the full JSON definition of one specific dataflow, not just its name or description.
- You want to export a dataflow's definition to back it up or move it elsewhere.
- You're inspecting exactly how a known dataflow is built — its queries and structure.
- You already know the workspace and dataflow ID and just need the underlying definition file.
- You're comparing two versions of a dataflow's definition and need the current exported JSON.
