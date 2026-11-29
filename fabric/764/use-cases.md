---
plane: Fabric
spotultra_id: "764"
operation_id: BackgroundJobs_GetExecuteSchedule
capability: data-factory/copy-job/get-execute-schedule
method: GET
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 764 — BackgroundJobs_GetExecuteSchedule

## 1. Checking a schedule before editing it

An owner reads the schedule with fabric/764, keeps its time zone and end date, changes only the `times`, and sends the full configuration back with fabric/798.

## 2. Verifying a new schedule

After creating a weekly schedule with fabric/816, a script reads it back with fabric/764 using the returned ID to confirm the weekdays and that it is enabled.

## 3. Identifying the owner

A schedule found with fabric/763 keeps running under a departed colleague; fabric/764 shows the `owner` details so the team knows whose identity it uses.
