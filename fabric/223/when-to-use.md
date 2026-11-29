---
plane: Fabric
spotultra_id: "223"
operation_id: BackgroundJobs_RunOnDemandExecute
capability: dataflows/dataflow-jobs/run-execute
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/execute/instances
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 223 — BackgroundJobs_RunOnDemandExecute

## Use this when

- You need a dataflow's data refreshed right now, without waiting for its next scheduled run.
- You want to kick off a one-time run of a dataflow after editing an upstream data source, so the refreshed output is available immediately.
- You want the run to use the dataflow's currently saved query definitions, without also applying any changes that are still pending.
- You want to apply pending changes to the dataflow and then immediately execute it with the latest definitions in a single call, using the apply-changes-if-needed option.
- You need to run the dataflow once with different parameter values than its saved defaults, without editing the dataflow itself.
- You want to trigger a dataflow's refresh programmatically as part of an ad hoc or event-driven process, rather than on a recurring schedule.
- You want to start a background job and then poll its status using the returned job instance location.
