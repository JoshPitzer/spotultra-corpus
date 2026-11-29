---
plane: Fabric
spotultra_id: "371"
operation_id: JobScheduler_ListItemSchedules
capability: fabric-items/job-schedules/list
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 371 — JobScheduler_ListItemSchedules

## Use this when

- You want to see every automatic run schedule that's currently set up for a specific item, such as a semantic model or a pipeline.
- You need to check whether a scheduled refresh or job run is enabled or disabled before deciding what to change.
- You're auditing how often and when a particular item's jobs are configured to run.
- You want to confirm a schedule's recurrence pattern — daily, weekly, monthly, or a recurring interval — and its time zone before relying on it.
- You need to find the owner of an existing schedule to know who set it up or who last modified it.
- You're building a view of all the schedules attached to an item, working through pages of results with a continuation token if there are many.
