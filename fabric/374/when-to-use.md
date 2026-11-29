---
plane: Fabric
spotultra_id: "374"
operation_id: JobScheduler_GetItemSchedule
capability: fabric-items/job-schedules/get
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 374 — JobScheduler_GetItemSchedule

## Use this when

- You already know the id of a schedule and want its full configuration, not the whole list of schedules on the item.
- You need to confirm whether a specific schedule is currently enabled or disabled.
- You want to verify a schedule's exact recurrence pattern, start and end time, or time zone before making a decision about it.
- You're checking the execution data attached to a particular schedule to understand what it will trigger.
- You want to see who owns or last modified a specific known schedule.
- You're double-checking a schedule's settings right after creating or updating it, using the schedule id you already have.
