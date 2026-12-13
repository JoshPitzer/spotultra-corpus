---
plane: Fabric
spotultra_id: "851"
operation_id: BackgroundJobs_DeleteCustomLivePoolSchedule
capability: spark/environment/delete-custom-live-pool-schedule
method: DELETE
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/jobs/runCustomLivePool/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 851 — BackgroundJobs_DeleteCustomLivePoolSchedule

## 1. Removing a test schedule

While trying out live pools, a platform engineer added an every-30-minutes `Cron` schedule to an environment. They list the environment's live pool schedules with fabric/860, find the test schedule's ID, and delete it with fabric/851, leaving the weekday-morning schedule in place.

## 2. Freeing a schedule slot

Creating a new live pool schedule with fabric/894 fails with `ScheduleExceedsLimit`. The owner lists the schedules with fabric/860, finds several old disabled ones, deletes them with fabric/851, and retries fabric/894.

## 3. Ending pre-warming for a project

A project that needed fast Spark session starts has ended. The team reads each schedule with fabric/861 to confirm it belongs to that environment's live pool, then removes it with fabric/851; anyone who still needs a warm pool starts one on demand with fabric/893.
