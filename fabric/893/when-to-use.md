---
plane: Fabric
spotultra_id: "893"
operation_id: BackgroundJobs_RunOnDemandCustomLivePool
capability: spark/environment/run-on-demand-custom-live-pool
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/jobs/runCustomLivePool/instances
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 893 — BackgroundJobs_RunOnDemandCustomLivePool

## Use this when

- I want an environment's Spark live pool warm right now, before a burst of notebook or job runs.
- I published new Spark settings or libraries to an environment and want to warm a pool with them straight away.
- I want to test that an environment's live pool starts before I put it on a schedule.
- A scheduled warm-up failed and I want to start one by hand.
