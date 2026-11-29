---
plane: Fabric
spotultra_id: "736"
operation_id: BackgroundJobs_DeleteExecuteSchedule
capability: data-factory/copy-job/delete-execute-schedule
method: DELETE
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 736 — BackgroundJobs_DeleteExecuteSchedule

## 1. Removing a test schedule

While setting up a copy job, an engineer added an every-15-minutes cron schedule to test it. They list the copy job's schedules with fabric/763, find the test schedule's ID, and delete it with fabric/736, leaving the production daily schedule in place.

## 2. Freeing a schedule slot

Creating a new schedule with fabric/816 fails with `ScheduleExceedsLimit`. The owner lists the existing schedules with fabric/763, sees several old disabled ones (which still count toward the limit), deletes them one by one with fabric/736, and then retries fabric/816.

## 3. Retiring a weekly load

A weekly copy job load is no longer needed but the copy job stays for ad hoc use. The team reads the schedule with fabric/764 to confirm it is the weekly one, then removes it with fabric/736; future runs are started on demand with fabric/815.
