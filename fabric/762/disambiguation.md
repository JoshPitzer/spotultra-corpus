---
plane: Fabric
spotultra_id: "762"
operation_id: BackgroundJobs_GetExecuteJobInstance
capability: data-factory/copy-job/get-execute-instance
method: GET
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/instances/{jobInstanceId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 762 — BackgroundJobs_GetExecuteJobInstance

## Commonly confused with

### Fabric 761 — BackgroundJobs_ListExecuteJobInstances

fabric/761 lists all runs of the copy job; this operation returns a single run by its job instance ID.

Choose Fabric 761 when: you do not yet have a job instance ID and need to find runs.

### Fabric 815 — BackgroundJobs_RunOnDemandExecute

fabric/815 starts a new copy job run; this operation only reads the state of an existing one.

Choose Fabric 815 when: you want to start a run rather than check one.

### Fabric 207 — BackgroundJobs_GetExecuteJobInstance

fabric/207 has the same operation name but reads a run of a data pipeline, not of a copy job.

Choose Fabric 207 when: the run belongs to a data pipeline.

### Fabric 368 — JobScheduler_GetItemJobInstance

fabric/368 is the generic job scheduler read of a job instance for any item; this operation is the copy job specific route.

Choose Fabric 368 when: you are working with a generic item ID rather than the copy job routes.
