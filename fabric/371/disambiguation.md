---
plane: Fabric
spotultra_id: "371"
operation_id: JobScheduler_ListItemSchedules
capability: fabric-items/job-schedules/list
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 371 — JobScheduler_ListItemSchedules

## Commonly confused with

### Fabric 372 — JobScheduler_CreateItemSchedule

This id lists all existing schedules for the item's job type; the sibling creates a brand-new schedule (POST).

Choose Fabric 372 when: the situation is setting up a new recurring run that doesn't exist yet.
Choose this operation when: the situation is seeing what schedules already exist for the item.

### Fabric 373 — JobScheduler_DeleteItemSchedule

This id lists all existing schedules for the item's job type; the sibling permanently removes one specific schedule by its id (DELETE).

Choose Fabric 373 when: the situation is removing a schedule that should no longer run.
Choose this operation when: the situation is viewing the schedules that currently exist, not removing any of them.

### Fabric 374 — JobScheduler_GetItemSchedule

This id returns the full list of schedules for the item's job type; the sibling returns just one schedule, identified by its schedule id (GET).

Choose Fabric 374 when: the situation is already knowing which specific schedule id you need details on.
Choose this operation when: the situation is discovering what schedules exist, including their ids, before drilling into any one of them.

### Fabric 375 — JobScheduler_UpdateItemSchedule

This id lists all existing schedules for the item's job type; the sibling changes the settings of one existing schedule by its id (PATCH).

Choose Fabric 375 when: the situation is changing an existing schedule's timing, recurrence, or enabled state.
Choose this operation when: the situation is reviewing the current schedules rather than changing any of them.
