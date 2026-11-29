---
plane: Fabric
spotultra_id: "372"
operation_id: JobScheduler_CreateItemSchedule
capability: fabric-items/job-schedules/create
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 372 — JobScheduler_CreateItemSchedule

## Use this when

- You want a semantic model, pipeline, or other item to refresh or run automatically on a recurring basis instead of manually.
- You need to set up a daily, weekly, monthly, or fixed-interval schedule for a specific item's job.
- You're configuring a new automated run and need to specify the start time, end time, and time zone it should follow.
- You want the new schedule to start out enabled or disabled, depending on whether it should begin running immediately.
- You're setting up a job that needs fixed execution data attached to every scheduled run.
- You want confirmation of the created schedule's id and settings so you can reference or track it going forward.
