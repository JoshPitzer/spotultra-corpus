---
plane: Fabric
spotultra_id: "212"
operation_id: BackgroundJobs_UpdateExecuteSchedule
capability: data-factory/pipeline-schedules/update
method: PATCH
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 212 — BackgroundJobs_UpdateExecuteSchedule

## 1. Shifting a pipeline's run window

A team's data pipeline currently runs during business hours and is competing with other workloads for capacity. They want the same daily cadence but shifted to run overnight instead. Updating the existing schedule's start time and time zone accomplishes this without deleting and recreating the schedule or losing its ID.

## 2. Pausing a schedule during a maintenance window

A pipeline schedule needs to stop firing while an upstream data source is down for maintenance, but the team wants to resume the exact same timing afterward. Setting `enabled` to false on the schedule pauses it, and setting it back to true later resumes it with the original configuration intact.

## 3. Changing a schedule's recurrence pattern

A pipeline was originally scheduled to run at fixed intervals, but the team now wants it to run only on specific weekdays at set times instead. Updating the schedule's configuration to a weekly type with the desired weekdays and time slots changes the recurrence without needing a new schedule.
