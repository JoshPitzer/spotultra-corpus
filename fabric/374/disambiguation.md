---
plane: Fabric
spotultra_id: "374"
operation_id: JobScheduler_GetItemSchedule
capability: fabric-items/job-schedules/get
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 374 — JobScheduler_GetItemSchedule

## Commonly confused with

### Fabric 371 — JobScheduler_ListItemSchedules

This id returns just one schedule, identified by its schedule id (GET); the sibling returns every schedule configured for the item's job type.

Choose Fabric 371 when: the situation is discovering what schedules exist, including their ids, before drilling into any one of them.
Choose this operation when: the situation is already knowing which specific schedule id you need details on.

### Fabric 372 — JobScheduler_CreateItemSchedule

This id only retrieves an existing schedule's details (GET), making no change; the sibling creates a brand-new schedule (POST).

Choose Fabric 372 when: the situation is bringing a new schedule into existence.
Choose this operation when: the situation is checking the details of a schedule that already exists.

### Fabric 373 — JobScheduler_DeleteItemSchedule

This id only retrieves a schedule's details (GET), making no change; the sibling permanently removes the schedule by its id (DELETE).

Choose Fabric 373 when: the situation is removing the schedule for good.
Choose this operation when: the situation is checking a schedule's details without removing it.

### Fabric 375 — JobScheduler_UpdateItemSchedule

This id only retrieves a schedule's current settings (GET), making no change; the sibling changes an existing schedule's settings by its id (PATCH).

Choose Fabric 375 when: the situation is changing a schedule's timing, recurrence, or enabled state.
Choose this operation when: the situation is reading a schedule's current settings without changing anything.
