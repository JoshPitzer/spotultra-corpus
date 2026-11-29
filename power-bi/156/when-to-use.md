---
plane: PowerBI
spotultra_id: "156"
operation_id: Dataflows_RefreshDataflow
capability: dataflows/refresh-dataflow/refresh
method: POST
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/refreshes
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 156 — Dataflows_RefreshDataflow

## Use this when

- You need a dataflow's data updated right now, outside of its normal schedule.
- Source data just changed and downstream reports need the dataflow reloaded immediately.
- You're kicking off a dataflow refresh as a step in an automated pipeline or deployment.
- You want to be emailed only if a dataflow's refresh fails.
- You need to force a full reprocessing of a dataflow rather than an incremental refresh.
- You're testing a dataflow after changing its queries and want to confirm it refreshes successfully.
