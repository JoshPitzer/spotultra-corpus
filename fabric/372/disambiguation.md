---
plane: Fabric
spotultra_id: "372"
operation_id: JobScheduler_CreateItemSchedule
capability: fabric-items/job-schedules/create
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 372 — JobScheduler_CreateItemSchedule

## Commonly confused with

### Fabric 371 — JobScheduler_ListItemSchedules

This id creates a brand-new schedule for the item's job type (POST); the sibling only lists the schedules that already exist (GET), making no change.

Choose Fabric 371 when: the situation is seeing what schedules already exist for the item.
Choose this operation when: the situation is setting up a new recurring run that doesn't exist yet.

### Fabric 373 — JobScheduler_DeleteItemSchedule

This id adds a new schedule; the sibling permanently removes an existing schedule by its id (DELETE).

Choose Fabric 373 when: the situation is removing a schedule that should no longer run.
Choose this operation when: the situation is adding a new recurring run.

### Fabric 374 — JobScheduler_GetItemSchedule

This id creates a schedule and returns the newly created record; the sibling only retrieves the details of one existing schedule by its id (GET), making no change.

Choose Fabric 374 when: the situation is checking the details of a schedule that already exists.
Choose this operation when: the situation is bringing a new schedule into existence.

### Fabric 375 — JobScheduler_UpdateItemSchedule

This id creates a brand-new schedule; the sibling changes the settings of an already-existing schedule by its id (PATCH).

Choose Fabric 375 when: the situation is changing the timing or settings of a schedule that already exists.
Choose this operation when: the situation is there is no schedule yet and one needs to be created.
