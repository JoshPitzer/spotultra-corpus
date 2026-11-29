---
plane: Fabric
spotultra_id: "368"
operation_id: JobScheduler_GetItemJobInstance
capability: fabric-jobs/item-jobs/get-instance
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/instances/{jobInstanceId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 368 — JobScheduler_GetItemJobInstance

## Commonly confused with

### Fabric 367 — JobScheduler_ListItemJobInstances

This sibling returns the item's broader run history across multiple job instances, rather than the details of one already-identified run.

Choose Fabric 367 when: the specific job instance ID isn't known yet, or the goal is to browse the item's run history.
Choose this operation when: the job instance ID is already known and only that one run's current details are needed.

### Fabric 369 — JobScheduler_CancelItemJobInstance

This sibling stops a specific, still-running job instance rather than reporting its current state.

Choose Fabric 369 when: the goal is to stop a job instance that is currently in progress.
Choose this operation when: the goal is to read the current status of a job instance, not to stop it.

### Fabric 370 — JobScheduler_RunOnDemandItemJob

This sibling starts a brand-new job run for the item; it does not return the state of an existing instance.

Choose Fabric 370 when: the goal is to trigger a new run of the item's job.
Choose this operation when: the goal is to check the state of a job instance that has already been started, using its known ID.
