---
plane: Fabric
spotultra_id: "196"
operation_id: BackgroundJobs_RunOnDemandExecute
capability: fabric-jobs/background-jobs/run-dbt-execute
method: POST
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/instances
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 196 — BackgroundJobs_RunOnDemandExecute

## Use this when

- I need to run my dbt job right now, without waiting for its next scheduled run.
- I fixed an upstream issue and want to re-run the dbt job immediately to confirm the fix worked.
- I'm triggering the dbt job from an external event or automation and need the run to start the moment that event happens.
- I need the new run's job instance link right away so I can poll it for progress and completion.
- I want a one-off dbt run outside the job's normal schedule, using the job's currently saved configuration.
