---
plane: Fabric
spotultra_id: "375"
operation_id: JobScheduler_UpdateItemSchedule
capability: fabric-items/job-schedules/update
method: PATCH
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 375 — JobScheduler_UpdateItemSchedule

## Use this when

- You need to change the time, recurrence pattern, or time zone of an existing schedule without deleting and recreating it.
- You want to temporarily turn off a schedule by disabling it, while keeping its configuration ready to re-enable later.
- You're switching a schedule from one recurrence type to another, such as from daily to weekly.
- You need to adjust the start or end time of a schedule that was originally set up with the wrong window.
- You want to update the execution data a schedule passes to its job without touching its timing.
- You're correcting a schedule's settings after noticing it's misconfigured, using its known schedule id.
