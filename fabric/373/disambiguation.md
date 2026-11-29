---
plane: Fabric
spotultra_id: "373"
operation_id: JobScheduler_DeleteItemSchedule
capability: fabric-items/job-schedules/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 373 — JobScheduler_DeleteItemSchedule

## Commonly confused with

### Fabric 371 — JobScheduler_ListItemSchedules

This id permanently removes one schedule by its id (DELETE); the sibling only lists the schedules that exist (GET), making no change.

Choose Fabric 371 when: the situation is seeing what schedules exist, including finding the id of the one to remove.
Choose this operation when: the situation is removing a specific schedule that's already been identified.

### Fabric 372 — JobScheduler_CreateItemSchedule

This id removes an existing schedule; the sibling adds a brand-new one (POST).

Choose Fabric 372 when: the situation is setting up a new recurring run.
Choose this operation when: the situation is getting rid of a schedule that should no longer run.

### Fabric 374 — JobScheduler_GetItemSchedule

This id permanently deletes a schedule; the sibling only retrieves the details of a schedule by its id (GET), making no change.

Choose Fabric 374 when: the situation is checking a schedule's details without removing it.
Choose this operation when: the situation is removing the schedule for good.

### Fabric 375 — JobScheduler_UpdateItemSchedule

This id removes a schedule entirely; the sibling changes an existing schedule's settings while keeping it in place (PATCH).

Choose Fabric 375 when: the situation is adjusting a schedule's timing or recurrence rather than removing it.
Choose this operation when: the situation is the schedule should stop existing altogether.
