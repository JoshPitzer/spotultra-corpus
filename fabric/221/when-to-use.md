---
plane: Fabric
spotultra_id: "221"
operation_id: BackgroundJobs_RunOnDemandApplyChanges
capability: dataflows/dataflow-jobs/run-apply-changes
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/applyChanges/instances
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 221 — BackgroundJobs_RunOnDemandApplyChanges

## Use this when

- You just edited the queries in a dataflow and want those changes committed right now, without waiting for a scheduled run.
- You need to confirm that a set of query edits is valid and applies cleanly before telling a stakeholder the dataflow is ready.
- You want to trigger the apply-changes step manually as a one-off action rather than setting up a recurring schedule for it.
- You are testing or validating a dataflow's authoring changes in a development or evaluation setting and need an immediate, on-demand apply.
- You need the URL of the resulting job instance so you can poll it afterward and confirm the changes were applied successfully.
