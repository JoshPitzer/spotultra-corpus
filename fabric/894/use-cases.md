---
plane: Fabric
spotultra_id: "894"
operation_id: BackgroundJobs_CreateCustomLivePoolSchedule
capability: spark/environment/create-custom-live-pool-schedule
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/jobs/runCustomLivePool/schedules
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 894 — BackgroundJobs_CreateCustomLivePoolSchedule

## 1. Weekday morning warm-up

A data engineering team creates a `Weekly` schedule with fabric/894: `weekdays` Monday to Friday, `times` `06:30`, `localTimeZoneId` set to their office time zone, and an end date at the close of the quarter.

## 2. Hitting the limit

fabric/894 fails with `ScheduleExceedsLimit`. The owner lists schedules with fabric/860, deletes unused ones with fabric/851, and retries.

## 3. From test run to schedule

After a manual warm-up with fabric/893 succeeds, a developer creates a `Daily` schedule with fabric/894 and later confirms its settings with fabric/861.
