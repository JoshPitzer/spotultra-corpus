---
plane: Fabric
spotultra_id: "375"
operation_id: JobScheduler_UpdateItemSchedule
capability: fabric-items/job-schedules/update
method: PATCH
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 375 — JobScheduler_UpdateItemSchedule

## Commonly confused with

### Fabric 371 — JobScheduler_ListItemSchedules

This id changes an existing schedule's settings by its id (PATCH); the sibling only lists the schedules that exist for the item, making no change.

Choose Fabric 371 when: the situation is reviewing the current schedules rather than changing any of them.
Choose this operation when: the situation is changing an existing schedule's timing, recurrence, or enabled state.

### Fabric 372 — JobScheduler_CreateItemSchedule

This id changes the settings of an already-existing schedule; the sibling creates a brand-new schedule (POST).

Choose Fabric 372 when: the situation is there is no schedule yet and one needs to be created.
Choose this operation when: the situation is changing the timing or settings of a schedule that already exists.

### Fabric 373 — JobScheduler_DeleteItemSchedule

This id changes an existing schedule's settings while keeping it in place (PATCH); the sibling permanently removes the schedule (DELETE).

Choose Fabric 373 when: the situation is the schedule should stop existing altogether.
Choose this operation when: the situation is adjusting a schedule's timing or recurrence rather than removing it.

### Fabric 374 — JobScheduler_GetItemSchedule

This id changes a schedule's current settings (PATCH); the sibling only retrieves the current settings (GET), making no change.

Choose Fabric 374 when: the situation is reading a schedule's current settings without changing anything.
Choose this operation when: the situation is changing a schedule's timing, recurrence, or enabled state.
