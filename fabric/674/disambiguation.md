---
plane: Fabric
spotultra_id: "674"
operation_id: BackgroundJobs_GetExecuteJobInstance
capability: fabric-jobs/background-jobs/get-databuildtooljob-instance
method: GET
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/instances/{jobInstanceId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 674 — BackgroundJobs_GetExecuteJobInstance

## Commonly confused with

### Fabric 196 — BackgroundJobs_RunOnDemandExecute

This sibling starts a new DataBuildToolJob execute run; it does not report the state of an existing run. Microsoft's example of its 202 `Location` header addresses this operation's resource; the service was also seen to return the generic route of Fabric 368.

Choose Fabric 196 when: the goal is to trigger a DataBuildToolJob execute run.
Choose this operation when: the run has already been started and only its current state is needed.

### Fabric 368 — JobScheduler_GetItemJobInstance

This sibling is the generic platform read for any item's job instance, addressed as `/items/{itemId}/jobs/instances/{jobInstanceId}`. It is a different route to the same run: Microsoft's example of a DataBuildToolJob run's `Location` header has the workload-specific route this operation declares, and the service was seen to return the generic one.

Choose Fabric 368 when: the returned Location is the generic item job instance route.
Choose this operation when: the returned Location is the DataBuildToolJob execute instance route.

### Fabric 207 — BackgroundJobs_GetExecuteJobInstance

This sibling carries the same operation name but reads a data pipeline's execute job instance, not a DataBuildToolJob's. The two are distinguished by the item-type segment in the path, never by the operation name.

Choose Fabric 207 when: the run belongs to a data pipeline.
Choose this operation when: the run belongs to a DataBuildToolJob.
