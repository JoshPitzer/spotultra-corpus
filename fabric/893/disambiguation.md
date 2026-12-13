---
plane: Fabric
spotultra_id: "893"
operation_id: BackgroundJobs_RunOnDemandCustomLivePool
capability: spark/environment/run-on-demand-custom-live-pool
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/jobs/runCustomLivePool/instances
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 893 — BackgroundJobs_RunOnDemandCustomLivePool

## Commonly confused with

### Fabric 894 — BackgroundJobs_CreateCustomLivePoolSchedule

fabric/894 sets up a recurring schedule that warms the live pool later; this operation starts one warm-up immediately.

Choose Fabric 894 when: the live pool should warm automatically on a cadence.

### Fabric 370 — JobScheduler_RunOnDemandItemJob

fabric/370 is the generic job scheduler run for any item and job type named in the path; this operation is the environment route for the `runCustomLivePool` job.

Choose Fabric 370 when: you are working with a generic item ID and job type.

### Fabric 264 — Items_PublishEnvironment

fabric/264 publishes an environment's staged libraries and Spark settings; this operation warms a live pool from what is already published.

Choose Fabric 264 when: staged changes need to become the environment's published configuration first.

### Fabric 137 — Environment_Start_Apache_Airflow_Job_Environment_(beta)

fabric/137 starts the environment of an Apache Airflow job, a different item type; this operation warms a Fabric environment's Spark live pool.

Choose Fabric 137 when: the item is an Apache Airflow job.

### Fabric 369 — JobScheduler_CancelItemJobInstance

fabric/369 cancels a job instance of any item through the generic job scheduler; this operation starts a new live pool run.

Choose Fabric 369 when: you want to stop a run that already exists.
