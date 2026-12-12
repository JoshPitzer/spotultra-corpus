---
plane: Fabric
spotultra_id: "861"
operation_id: BackgroundJobs_GetCustomLivePoolSchedule
capability: spark/environment/get-custom-live-pool-schedule
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/jobs/runCustomLivePool/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 861 — BackgroundJobs_GetCustomLivePoolSchedule

## 1. Checking a schedule before editing

An engineer gets the schedule with fabric/861, copies its `configuration`, changes only the `times`, and sends the full object back with `enabled` through fabric/884.

## 2. Confirming an update

After disabling a schedule with fabric/884, a script reads it with fabric/861 and checks that `enabled` is false.

## 3. Tracing an unexpected warm-up

Spark capacity is being used at 05:00 every Sunday. An operator lists the environment's schedules with fabric/860, reads the `Weekly` one with fabric/861, and sees from `owner` who added it.
