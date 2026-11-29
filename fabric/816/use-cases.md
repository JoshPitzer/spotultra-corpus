---
plane: Fabric
spotultra_id: "816"
operation_id: BackgroundJobs_ScheduleExecute
capability: data-factory/copy-job/schedule-execute
method: POST
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 816 — BackgroundJobs_ScheduleExecute

## 1. Nightly load

After testing a copy job with fabric/815, the owner creates a `Daily` schedule at 02:00 in their local time zone with fabric/816, then confirms it with fabric/764.

## 2. Frequent incremental copy

A team wants a copy job to run every 30 minutes during a project. They create a `Cron` schedule with an interval of 30 and an end date with fabric/816.

## 3. Hitting the schedule limit

fabric/816 returns `ScheduleExceedsLimit`. The owner lists schedules with fabric/763, deletes unused disabled ones with fabric/736, and retries fabric/816.
