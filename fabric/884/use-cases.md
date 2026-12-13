---
plane: Fabric
spotultra_id: "884"
operation_id: BackgroundJobs_UpdateCustomLivePoolSchedule
capability: spark/environment/update-custom-live-pool-schedule
method: PATCH
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/jobs/runCustomLivePool/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 884 — BackgroundJobs_UpdateCustomLivePoolSchedule

## 1. Pausing over a holiday

For a two-week holiday an owner reads each live pool schedule with fabric/861 and sends it back through fabric/884 with `enabled` false, then re-enables them the same way afterwards.

## 2. Moving the warm-up earlier

Batch notebooks now start at 06:00. An engineer changes the `Daily` schedule's `times` from `07:00` to `05:45` with fabric/884 so the pool is warm before they begin.

## 3. Weekdays only

A daily warm-up is wasting capacity at weekends. The schedule is changed with fabric/884 to a `Weekly` configuration with `weekdays` Monday to Friday and the same `times`.
