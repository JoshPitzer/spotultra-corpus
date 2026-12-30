---
plane: Fabric
spotultra_id: "928"
operation_id: PipelineRuns_QueryActivityRuns
capability: data-factory/pipeline-activity-runs/query-activity-runs
method: POST
path: /v1/workspaces/{workspaceId}/datapipelines/pipelineruns/{jobInstanceId}/queryactivityruns
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
note: For `lastUpdatedBefore`, send a date well in the future, such as next year: with a time before the run ends, entries are missing without an error. Give a run ID you have as the value; the pipeline is then not needed. If fabric/205 answers 404, fabric/367 has the run ID. If `ExecutePipeline` started the run, its ID is `output.pipelineRunId` of the parent's entry. An activity that did not start has no entry. The list is empty when `lastUpdatedBefore` is before the run, the ID is not a pipeline run's, or Fabric refused the run before its first activity.
---

# Fabric 928 — PipelineRuns_QueryActivityRuns

## Operation

POST `/v1/workspaces/{workspaceId}/datapipelines/pipelineruns/{jobInstanceId}/queryactivityruns` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the result of each activity of one data pipeline run: its status, its times, its error, and the input and output it had. It shows which step of a failed run failed and why, and it changes nothing.

The run is named by its job instance ID, which fabric/205 and fabric/367 list. Filters narrow the list, for example to the statuses `Failed` and `TimedOut`.

## What it returns or changes

`value` holds one entry for each attempt of each activity, with `activityName`, `activityType`, `status`, `activityRunStart`, `activityRunEnd`, `durationInMs`, `error`, `input` and `output`. A retried activity has one entry per attempt. An activity in a loop has one per pass, and the entries of one pass share an `iterationHash`. In the `error` of an activity that did not fail, the code, the message and the failure type are empty. They can be empty for one that timed out too, so go by the `status`.

The entry of an `ExecutePipeline` activity has `pipelineRunId` in its `output`. That is the run it started, and this operation reads that run too, although fabric/367 does not list it.

## Who can call it and at what scope

Results are scoped to one pipeline run in one workspace. The delegated scopes and the workspace role it needs are unresolved: Microsoft's page names none.

## Limitations

Skipped activities are not in the list. The list is also empty, with status `200`, when the workspace has no run with that ID, when the run is not a pipeline's, and when Fabric refused the run before its first activity: then only the `failureReason` of the run says why.
