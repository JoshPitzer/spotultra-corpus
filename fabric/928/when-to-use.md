---
plane: Fabric
spotultra_id: "928"
operation_id: PipelineRuns_QueryActivityRuns
capability: data-factory/pipeline-activity-runs/query-activity-runs
method: POST
path: /v1/workspaces/{workspaceId}/datapipelines/pipelineruns/{jobInstanceId}/queryactivityruns
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 928 — PipelineRuns_QueryActivityRuns

## Use this when

- A pipeline run failed and you need to know which activity failed and with which error.
- A run ended as `Completed` and you want to see whether an activity failed and was handled.
- You need what an activity returned, such as the number of rows a copy wrote.
- You want to see how often an activity was retried, or what each pass of a loop did.
- You need the result of a pipeline that another pipeline started with `ExecutePipeline`.
