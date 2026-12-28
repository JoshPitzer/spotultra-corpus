---
plane: Fabric
spotultra_id: "928"
operation_id: PipelineRuns_QueryActivityRuns
capability: data-factory/pipeline-activity-runs/query-activity-runs
method: POST
path: /v1/workspaces/{workspaceId}/datapipelines/pipelineruns/{jobInstanceId}/queryactivityruns
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 928 — PipelineRuns_QueryActivityRuns

## 1. Finding the step that failed

A nightly pipeline is listed as failed. Reading its activity runs with a filter on the statuses `Failed` and `TimedOut` returns the activity that stopped it, with the error code and message it left, so the cause can be repaired without opening the portal.

## 2. Checking a run that looks right

A run ended as completed, but a handler may have caught an error. Reading all its activity runs shows each status, and so whether a step failed on the way.

## 3. Following a pipeline into the one it started

A parent pipeline failed in its `ExecutePipeline` activity. That activity's `output` gives the run ID of the called pipeline, and a second read with this ID returns the activity that failed there.
