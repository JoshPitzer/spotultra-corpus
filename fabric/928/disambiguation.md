---
plane: Fabric
spotultra_id: "928"
operation_id: PipelineRuns_QueryActivityRuns
capability: data-factory/pipeline-activity-runs/query-activity-runs
method: POST
path: /v1/workspaces/{workspaceId}/datapipelines/pipelineruns/{jobInstanceId}/queryactivityruns
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 928 — PipelineRuns_QueryActivityRuns

## Commonly confused with

### Fabric 207 — BackgroundJobs_GetExecuteJobInstance

This sibling reads one run of a data pipeline as a whole: its status, its times and one failure reason. It says nothing of the single activities.

Choose Fabric 207 when: the status of the whole run is enough.
Choose this operation when: the result of each activity is needed.

### Fabric 368 — JobScheduler_GetItemJobInstance

This sibling reads one run of any item as a whole. It names a run by the same ID.

Choose Fabric 368 when: the run belongs to another type of item, or only its status is needed.
Choose this operation when: the run is a data pipeline's and its activities are the question.

### Fabric 205 — BackgroundJobs_ListExecuteJobInstances

This sibling lists the runs of one data pipeline. This operation lists the activities inside one run.

Choose Fabric 205 when: the run is not known yet.
Choose this operation when: the run is known and its activities are needed.
