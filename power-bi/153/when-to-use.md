---
plane: PowerBI
spotultra_id: "153"
operation_id: Dataflows_UpdateDataflow
capability: dataflows/dataflows/update
method: PATCH
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 153 — Dataflows_UpdateDataflow

## Use this when

- You want to rename an existing dataflow.
- You need to update a dataflow's description to better reflect what it does.
- You want to turn native queries on or off for a specific dataflow.
- You need to change a dataflow's compute engine behavior — optimizing it, forcing it on, or disabling it.
- You already know which dataflow needs its settings changed and just want to change them in place, without touching its underlying query logic.
