---
plane: Fabric
spotultra_id: "761"
operation_id: BackgroundJobs_ListExecuteJobInstances
capability: data-factory/copy-job/list-execute-instances
method: GET
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/instances
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 761 — BackgroundJobs_ListExecuteJobInstances

## Commonly confused with

### Fabric 762 — BackgroundJobs_GetExecuteJobInstance

fabric/762 returns one run you already have the job instance ID for; this operation lists all runs of the copy job.

Choose Fabric 762 when: you already know the job instance ID and want just that run.

### Fabric 763 — BackgroundJobs_ListExecuteSchedules

fabric/763 lists the copy job's schedules (the recurring triggers), not the runs they produced.

Choose Fabric 763 when: you want the configured schedules rather than run history.

### Fabric 205 — BackgroundJobs_ListExecuteJobInstances

fabric/205 has the same operation name but lists runs of a data pipeline; this one lists runs of a copy job.

Choose Fabric 205 when: the item is a data pipeline.

### Fabric 367 — JobScheduler_ListItemJobInstances

fabric/367 is the generic job scheduler list that works for any item ID; this operation is the copy job specific route.

Choose Fabric 367 when: you are working with generic item IDs across item types.
