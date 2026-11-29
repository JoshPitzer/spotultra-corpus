---
plane: Fabric
spotultra_id: "798"
operation_id: BackgroundJobs_UpdateExecuteSchedule
capability: data-factory/copy-job/update-execute-schedule
method: PATCH
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 798 — BackgroundJobs_UpdateExecuteSchedule

## 1. Pausing during maintenance

Before a source system's maintenance window, an owner reads the schedule with fabric/764 and sends the same configuration back with `enabled` set to false using fabric/798; afterwards they set it to true again.

## 2. Changing the cadence

A copy job that ran daily should run only on weekdays. The owner finds the schedule with fabric/763 and updates it with fabric/798 to a `Weekly` configuration listing Monday to Friday.

## 3. Extending a schedule

A schedule's end date is approaching. The owner reads it with fabric/764 and updates `endDateTime` with fabric/798, keeping all other settings.
