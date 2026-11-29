---
plane: Fabric
spotultra_id: "373"
operation_id: JobScheduler_DeleteItemSchedule
capability: fabric-items/job-schedules/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 373 — JobScheduler_DeleteItemSchedule

## Use this when

- You want to stop a specific recurring refresh or job run from happening again.
- A schedule was set up by mistake or is no longer needed and should be permanently removed.
- You're cleaning up unused or outdated schedules attached to an item.
- You're replacing an old schedule with a differently configured one and need the old one gone first.
- You've identified the exact schedule id that should no longer trigger the job and want it removed.
- You need to free up room under an item's schedule limit by removing a schedule that's no longer required.
