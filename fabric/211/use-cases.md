---
plane: Fabric
spotultra_id: "211"
operation_id: BackgroundJobs_GetExecuteSchedule
capability: data-factory/pipeline-schedules/get
method: GET
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 211 — BackgroundJobs_GetExecuteSchedule

## 1. Confirming a schedule is still active

A pipeline owner suspects a scheduled refresh silently stopped firing. They look up the schedule by its ID to confirm whether `enabled` is still true and check the configured start and end times.

## 2. Investigating an unexpected pipeline run

A pipeline ran at an unusual time and someone wants to understand why. They fetch the schedule's details to see its recurrence configuration and confirm it matches the run they observed.

## 3. Reviewing ownership before making a change

Before editing or deleting a schedule, someone wants to know who created it. They retrieve the schedule to see its `owner` field and confirm who is responsible for it.
